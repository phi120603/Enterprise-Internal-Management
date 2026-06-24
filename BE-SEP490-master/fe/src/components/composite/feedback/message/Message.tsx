import { type HTMLAttributes } from "react";
import styles from "./Message.module.css";
import clsx from "clsx";

export const MESSAGE_VARIANTS = {
  helper: "helper",
  error: "error",
  success: "success",
  warning: "warning",
} as const;

export type MessageVariant =
  (typeof MESSAGE_VARIANTS)[keyof typeof MESSAGE_VARIANTS];

type MessageProps = HTMLAttributes<HTMLDivElement> & {
  variant?: MessageVariant;
};

export const Message = ({
  variant,
  className,
  children,
  ...rest
}: MessageProps) => {
  return (
    <div
      className={clsx(styles.message, variant && styles[variant], className)}
      {...rest}
    >
      {children}
    </div>
  );
};
