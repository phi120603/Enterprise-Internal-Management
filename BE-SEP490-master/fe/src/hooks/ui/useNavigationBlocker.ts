import { useCallback, useEffect, useRef } from "react";
import { useBlocker } from "react-router-dom";
import { useGlobalModal } from "@/app/providers";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { clearNavigationIntent } from "@/utils/navigation-intent.util";
import { useBeforeUnloadWarning } from "./useBeforeUnloadWarning";

type UseNavigationBlockerOptions = {
  when: () => boolean;
};

export function useNavigationBlocker({ when }: UseNavigationBlockerOptions) {
  const { openConfirmModalAsync } = useGlobalModal();
  const shouldWarnBeforeUnload = useCallback(() => when(), [when]);

  // Never block auth redirects to login; they must always proceed (logout/401/session-expiry).
  const shouldBlockNavigation = useCallback(
    ({ nextLocation }: { nextLocation: { pathname: string } }) => {
      if (nextLocation.pathname === ROUTES.login.path) {
        return false;
      }

      return when();
    },
    [when],
  );
  const blocker = useBlocker(shouldBlockNavigation);
  const isHandlingRef = useRef(false);

  useBeforeUnloadWarning({
    when: shouldWarnBeforeUnload,
  });

  useEffect(() => {
    if (blocker.state !== "blocked" || isHandlingRef.current) return;

    isHandlingRef.current = true;
    clearNavigationIntent();

    openConfirmModalAsync({
      title: MESSAGES.navigation.leaveWarningTitle,
      message: MESSAGES.navigation.leaveWarningMessage,
      confirmLabel: MESSAGES.navigation.leaveAction,
      cancelLabel: MESSAGES.system.cancel,
    }).then((confirmed) => {
      isHandlingRef.current = false;
      if (confirmed) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    });
  }, [blocker, openConfirmModalAsync]);
}
