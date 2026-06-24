import { type ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";
import { Button, BUTTON_RADIUS, BUTTON_VARIANTS } from "../../button/Button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { Heading } from "../../../typography/heading";
import { TEXT_WEIGHTS } from "../../../typography/text";
import clsx from "clsx";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

export const MODAL_WIDTH = {
  sm: "width_sm",
  md: "width_md",
  lg: "width_lg",
  xl: "width_xl",
  content: "width_content",
} as const;

export type ModalWidth = (typeof MODAL_WIDTH)[keyof typeof MODAL_WIDTH];

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  width?: ModalWidth;
  fullScreen?: boolean;
  closeOnEscape?: boolean;
  closeOnOverlayClick?: boolean;
  children: ReactNode;
};

export function Modal({
  open,
  onClose,
  title,
  width = MODAL_WIDTH.lg,
  fullScreen = false,
  closeOnEscape = true,
  closeOnOverlayClick = true,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open || !closeOnEscape) return;

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, closeOnEscape, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className={clsx(styles.overlay, fullScreen && styles.overlay_fullScreen)}
      onClick={closeOnOverlayClick ? onClose : undefined}
    >
      <div
        className={clsx(
          styles.modal,
          styles[width],
          fullScreen && styles.fullScreen,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          {title && (
            <Heading
              level={3}
              weight={TEXT_WEIGHTS.semibold}
              truncate
              className={styles.title}
            >
              {title}
            </Heading>
          )}

          <Button
            icon
            variant={BUTTON_VARIANTS.ghost}
            shadow={false}
            radius={BUTTON_RADIUS.full}
            className={styles.closeButton}
            onClick={onClose}
            aria-label={translateKey(LOCALE_KEYS.common.closeAction)}
          >
            <Icon name={ICON_KEYS.close} className={styles.buttonIcon} />
          </Button>
        </div>

        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}
