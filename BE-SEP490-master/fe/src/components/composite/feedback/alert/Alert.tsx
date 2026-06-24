import { type HTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Alert.module.css";

export const ALERT_VARIANTS = {
  info: "info",
  success: "success",
  error: "error",
  warning: "warning",
} as const;

export type AlertVariant = (typeof ALERT_VARIANTS)[keyof typeof ALERT_VARIANTS];

type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: AlertVariant;
};

export function Alert({
  variant = ALERT_VARIANTS.info,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      role="alert"
      className={clsx(styles.alert, styles[`variant_${variant}`], className)}
      {...rest}
    >
      {children}
    </div>
  );
}
