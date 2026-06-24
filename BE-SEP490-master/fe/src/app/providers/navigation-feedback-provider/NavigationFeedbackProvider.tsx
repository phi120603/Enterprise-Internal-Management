import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { MESSAGES } from "@/data/constants/messages";
import { setApiForbiddenHandler } from "@/lib";
import {
  buildLocationPath,
  isFeedbackExcludedPath,
  resolveFeedbackRedirectPath,
} from "./navigation-feedback.util";
import { useGlobalModal } from "../global-modal-provider";

type NavigationModalState = {
  title?: ReactNode;
  message: ReactNode;
};

type NavigationRedirectState = NavigationModalState & {
  blockedPath?: string;
  redirectTo?: string;
};

type NavigationFeedbackContextType = {
  previousPagePath: string | null;
  showNavigationModal: (modal: NavigationModalState) => void;
  redirectWithModal: (feedback: NavigationRedirectState) => void;
};

const NavigationFeedbackContext =
  createContext<NavigationFeedbackContextType | null>(null);

type NavigationFeedbackProviderProps = {
  children: ReactNode;
};

export function NavigationFeedbackProvider({
  children,
}: NavigationFeedbackProviderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { openSimpleMessageModal } = useGlobalModal();
  const currentPagePathRef = useRef<string | null>(null);
  const previousPagePathRef = useRef<string | null>(null);
  const redirectInProgressRef = useRef(false);
  const [previousPagePath, setPreviousPagePath] = useState<string | null>(null);

  useEffect(() => {
    const nextPath = buildLocationPath(
      location.pathname,
      location.search,
      location.hash,
    );
    const currentTrackedPath = currentPagePathRef.current;

    if (
      currentTrackedPath &&
      currentTrackedPath !== nextPath &&
      !isFeedbackExcludedPath(currentTrackedPath)
    ) {
      previousPagePathRef.current = currentTrackedPath;
      setPreviousPagePath(currentTrackedPath);
    }

    currentPagePathRef.current = nextPath;
    redirectInProgressRef.current = false;
  }, [location.hash, location.pathname, location.search]);

  const showNavigationModal = useCallback(
    (modal: NavigationModalState) => {
      openSimpleMessageModal({
        title: modal.title,
        message: modal.message,
        width: MODAL_WIDTH.sm,
      });
    },
    [openSimpleMessageModal],
  );

  const redirectWithModal = useCallback(
    ({ blockedPath, redirectTo, ...modal }: NavigationRedirectState) => {
      if (redirectInProgressRef.current) {
        return;
      }

      redirectInProgressRef.current = true;
      showNavigationModal(modal);

      navigate(
        redirectTo ??
          resolveFeedbackRedirectPath({
            blockedPath,
            currentTrackedPath: currentPagePathRef.current,
            previousTrackedPath: previousPagePathRef.current,
          }),
        { replace: true },
      );
    },
    [navigate, showNavigationModal],
  );

  useEffect(() => {
    setApiForbiddenHandler((message) => {
      redirectWithModal({
        title: MESSAGES.system.forbidden.heading,
        message: message ?? MESSAGES.auth.noPermission,
      });
    });

    return () => {
      setApiForbiddenHandler(null);
    };
  }, [redirectWithModal]);

  const value = useMemo(
    () => ({
      previousPagePath,
      showNavigationModal,
      redirectWithModal,
    }),
    [previousPagePath, redirectWithModal, showNavigationModal],
  );

  return (
    <NavigationFeedbackContext.Provider value={value}>
      {children}
    </NavigationFeedbackContext.Provider>
  );
}

export function useNavigationFeedback() {
  const context = useContext(NavigationFeedbackContext);

  if (!context) {
    throw new Error(
      "useNavigationFeedback must be used inside NavigationFeedbackProvider",
    );
  }

  return context;
}
