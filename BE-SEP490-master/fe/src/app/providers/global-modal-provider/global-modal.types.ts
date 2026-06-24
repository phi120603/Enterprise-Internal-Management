import { type ReactNode } from "react";
import { type ButtonVariant } from "@/components/composite/button";
import { type ModalWidth } from "@/components/composite/feedback/modal";

export type GlobalModalBaseOptions = {
  title?: ReactNode;
  width?: ModalWidth;
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
};

export type GlobalModalOptions = GlobalModalBaseOptions & {
  content: ReactNode;
};

export type GlobalModalMessageOptions = GlobalModalBaseOptions & {
  message: ReactNode;
};

export type SimpleMessageModalOptions = GlobalModalMessageOptions & {
  dismissLabel?: ReactNode;
  onDismiss?: () => void;
};

export type ConfirmModalOptions = GlobalModalMessageOptions & {
  cancelLabel?: ReactNode;
  confirmLabel?: ReactNode;
  onCancel?: () => void;
  onConfirm: () => void;
};

export type DestructiveConfirmModalOptions = Omit<
  ConfirmModalOptions,
  "confirmLabel"
> & {
  confirmLabel?: ReactNode;
};

export type ConfirmModalAsyncOptions = Omit<
  ConfirmModalOptions,
  "onConfirm"
> & {
  onConfirm?: () => void;
};

export type DestructiveConfirmModalAsyncOptions = Omit<
  DestructiveConfirmModalOptions,
  "onConfirm"
> & {
  onConfirm?: () => void;
};

export type ConfirmModalInternalOptions = Omit<
  ConfirmModalOptions,
  "onConfirm"
> & {
  onConfirm?: () => void;
  confirmVariant: ButtonVariant;
};

export type GlobalModalContextType = {
  isModalOpen: boolean;
  openModal: (options: GlobalModalOptions) => void;
  closeModal: () => void;
  openSimpleMessageModal: (options: SimpleMessageModalOptions) => void;
  openConfirmModal: (options: ConfirmModalOptions) => void;
  openDestructiveConfirmModal: (
    options: DestructiveConfirmModalOptions,
  ) => void;
  openConfirmModalAsync: (
    options: ConfirmModalAsyncOptions,
  ) => Promise<boolean>;
  openDestructiveConfirmModalAsync: (
    options: DestructiveConfirmModalAsyncOptions,
  ) => Promise<boolean>;
};

export type GlobalModalProviderProps = {
  children: ReactNode;
};
