import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { BUTTON_VARIANTS } from "@/components/composite/button";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { MESSAGES } from "@/data/constants/messages";
import {
  ConfirmModalContent,
  SimpleMessageModalContent,
} from "./global-modal.content";
import {
  type ConfirmModalAsyncOptions,
  type ConfirmModalInternalOptions,
  type ConfirmModalOptions,
  type DestructiveConfirmModalAsyncOptions,
  type DestructiveConfirmModalOptions,
  type GlobalModalContextType,
  type GlobalModalOptions,
  type GlobalModalProviderProps,
  type SimpleMessageModalOptions,
} from "./global-modal.types";

export {
  type ConfirmModalAsyncOptions,
  type ConfirmModalOptions,
  type DestructiveConfirmModalAsyncOptions,
  type DestructiveConfirmModalOptions,
  type GlobalModalOptions,
  type SimpleMessageModalOptions,
} from "./global-modal.types";

const GlobalModalContext = createContext<GlobalModalContextType | null>(null);

export function GlobalModalProvider({ children }: GlobalModalProviderProps) {
  const [modalOptions, setModalOptions] = useState<GlobalModalOptions | null>(
    null,
  );
  const confirmResolverRef = useRef<((confirmed: boolean) => void) | null>(
    null,
  );

  const resolvePendingConfirm = useCallback((confirmed: boolean) => {
    const resolver = confirmResolverRef.current;

    if (!resolver) {
      return;
    }

    confirmResolverRef.current = null;
    resolver(confirmed);
  }, []);

  const closeModalWithResult = useCallback(
    (confirmed: boolean) => {
      setModalOptions(null);
      resolvePendingConfirm(confirmed);
    },
    [resolvePendingConfirm],
  );

  const openModal = useCallback(
    (options: GlobalModalOptions) => {
      resolvePendingConfirm(false);
      setModalOptions(options);
    },
    [resolvePendingConfirm],
  );

  const closeModal = useCallback(() => {
    closeModalWithResult(false);
  }, [closeModalWithResult]);

  const closeWithCallback = useCallback(
    (callback?: () => void, confirmed = false) => {
      closeModalWithResult(confirmed);
      callback?.();
    },
    [closeModalWithResult],
  );

  useEffect(() => {
    return () => {
      resolvePendingConfirm(false);
    };
  }, [resolvePendingConfirm]);

  const openSimpleMessageModal = useCallback(
    ({
      title,
      message,
      dismissLabel = MESSAGES.system.dismiss,
      onDismiss,
      width = MODAL_WIDTH.sm,
      ...modalBehavior
    }: SimpleMessageModalOptions) => {
      openModal({
        title,
        width,
        ...modalBehavior,
        content: (
          <SimpleMessageModalContent
            message={message}
            dismissLabel={dismissLabel}
            onDismiss={() => closeWithCallback(onDismiss, false)}
          />
        ),
      });
    },
    [closeWithCallback, openModal],
  );

  const openConfirmLikeModal = useCallback(
    ({
      title,
      message,
      cancelLabel = MESSAGES.system.cancel,
      confirmLabel = MESSAGES.system.confirm,
      onCancel,
      onConfirm,
      confirmVariant,
      width = MODAL_WIDTH.sm,
      closeOnOverlayClick = false,
      ...modalBehavior
    }: ConfirmModalInternalOptions) => {
      openModal({
        title,
        width,
        closeOnOverlayClick,
        ...modalBehavior,
        content: (
          <ConfirmModalContent
            message={message}
            cancelLabel={cancelLabel}
            confirmLabel={confirmLabel}
            confirmVariant={confirmVariant}
            onCancel={() => closeWithCallback(onCancel, false)}
            onConfirm={() => closeWithCallback(onConfirm, true)}
          />
        ),
      });
    },
    [closeWithCallback, openModal],
  );

  const openConfirmModal = useCallback(
    (options: ConfirmModalOptions) => {
      openConfirmLikeModal({
        ...options,
        confirmVariant: BUTTON_VARIANTS.primaryGradient,
      });
    },
    [openConfirmLikeModal],
  );

  const openDestructiveConfirmModal = useCallback(
    ({
      confirmLabel = MESSAGES.system.deleteAction,
      ...options
    }: DestructiveConfirmModalOptions) => {
      openConfirmLikeModal({
        ...options,
        confirmLabel,
        confirmVariant: BUTTON_VARIANTS.danger,
      });
    },
    [openConfirmLikeModal],
  );

  const openConfirmModalAsync = useCallback(
    (options: ConfirmModalAsyncOptions) => {
      return new Promise<boolean>((resolve) => {
        openConfirmLikeModal({
          ...options,
          confirmVariant: BUTTON_VARIANTS.primaryGradient,
        });

        confirmResolverRef.current = resolve;
      });
    },
    [openConfirmLikeModal],
  );

  const openDestructiveConfirmModalAsync = useCallback(
    ({
      confirmLabel = MESSAGES.system.deleteAction,
      ...options
    }: DestructiveConfirmModalAsyncOptions) => {
      return new Promise<boolean>((resolve) => {
        openConfirmLikeModal({
          ...options,
          confirmLabel,
          confirmVariant: BUTTON_VARIANTS.danger,
        });

        confirmResolverRef.current = resolve;
      });
    },
    [openConfirmLikeModal],
  );

  const value = useMemo(
    () => ({
      isModalOpen: !!modalOptions,
      openModal,
      closeModal,
      openSimpleMessageModal,
      openConfirmModal,
      openDestructiveConfirmModal,
      openConfirmModalAsync,
      openDestructiveConfirmModalAsync,
    }),
    [
      closeModal,
      modalOptions,
      openConfirmModalAsync,
      openConfirmModal,
      openDestructiveConfirmModalAsync,
      openDestructiveConfirmModal,
      openModal,
      openSimpleMessageModal,
    ],
  );

  return (
    <GlobalModalContext.Provider value={value}>
      {children}

      <Modal
        open={!!modalOptions}
        onClose={closeModal}
        title={modalOptions?.title}
        width={modalOptions?.width ?? MODAL_WIDTH.lg}
        closeOnEscape={modalOptions?.closeOnEscape ?? true}
        closeOnOverlayClick={modalOptions?.closeOnOverlayClick ?? true}
      >
        {modalOptions?.content}
      </Modal>
    </GlobalModalContext.Provider>
  );
}

export function useGlobalModal() {
  const context = useContext(GlobalModalContext);

  if (!context) {
    throw new Error("useGlobalModal must be used inside GlobalModalProvider");
  }

  return context;
}
