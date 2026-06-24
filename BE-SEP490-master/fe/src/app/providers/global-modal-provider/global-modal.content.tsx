import {
  Button,
  BUTTON_VARIANTS,
  type ButtonVariant,
} from "@/components/composite/button";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { type ReactNode } from "react";
import styles from "./GlobalModalProvider.module.css";

type SimpleMessageModalContentProps = {
  message: ReactNode;
  dismissLabel: ReactNode;
  onDismiss: () => void;
};

export function SimpleMessageModalContent({
  message,
  dismissLabel,
  onDismiss,
}: SimpleMessageModalContentProps) {
  return (
    <div className={styles.content}>
      <Text as="p" tone={TEXT_TONES.secondary}>
        {message}
      </Text>

      <div className={styles.actions}>
        <Button onClick={onDismiss}>{dismissLabel}</Button>
      </div>
    </div>
  );
}

type ConfirmModalContentProps = {
  message: ReactNode;
  cancelLabel: ReactNode;
  confirmLabel: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
  confirmVariant: ButtonVariant;
};

export function ConfirmModalContent({
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  confirmVariant,
}: ConfirmModalContentProps) {
  return (
    <div className={styles.content}>
      <Text as="p" tone={TEXT_TONES.secondary}>
        {message}
      </Text>

      <div className={styles.actions}>
        <Button variant={BUTTON_VARIANTS.ghost} onClick={onCancel}>
          {cancelLabel}
        </Button>

        <Button variant={confirmVariant} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </div>
  );
}
