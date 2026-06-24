import { type HTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import styles from "./Badge.module.css";

/* Variants */
export const BADGE_VARIANTS = {
  default: "variant_default",
  primary: "variant_primary",
  success: "variant_success",
  warning: "variant_warning",
  danger: "variant_danger",
} as const;

export type BadgeVariant = (typeof BADGE_VARIANTS)[keyof typeof BADGE_VARIANTS];

/* Sizes */
export const BADGE_SIZES = {
  sm: "size_sm",
  md: "size_md",
} as const;

export type BadgeSize = (typeof BADGE_SIZES)[keyof typeof BADGE_SIZES];

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  circle?: boolean;
};

export function Badge({
  children,
  variant = BADGE_VARIANTS.default,
  size = BADGE_SIZES.md,
  circle = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(
        styles.badge,
        styles[variant],
        styles[size],
        circle && styles.circle,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
