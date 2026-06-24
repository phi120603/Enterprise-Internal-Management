import { type ComponentProps } from "react";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import clsx from "clsx";
import styles from "./SubmitActionButton.module.css";

type SubmitActionButtonProps = Omit<ComponentProps<typeof Button>, "type">;

export function SubmitActionButton({
  className,
  children,
  ...props
}: SubmitActionButtonProps) {
  return (
    <Button
      type="submit"
      variant={BUTTON_VARIANTS.success}
      radius={BUTTON_RADIUS.full}
      className={clsx(styles.button, className)}
      {...props}
    >
      {children}
    </Button>
  );
}
