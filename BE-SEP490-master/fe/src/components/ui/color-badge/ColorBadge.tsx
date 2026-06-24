import { type HTMLAttributes, type ReactNode } from "react";
import clsx from "clsx";
import styles from "./ColorBadge.module.css";

export const COLOR_BADGE_VARIANTS = {
  blueTag: "variant_blueTag",
  greenTag: "variant_greenTag",
  tealTag: "variant_tealTag",
  purpleTag: "variant_purpleTag",
  redTag: "variant_redTag",
  yellowTag: "variant_yellowTag",
  orangeTag: "variant_orangeTag",
  magentaTag: "variant_magentaTag",
  limeTag: "variant_limeTag",
  greyTag: "variant_greyTag",
} as const;

export type ColorBadgeVariant =
  (typeof COLOR_BADGE_VARIANTS)[keyof typeof COLOR_BADGE_VARIANTS];

export const COLOR_BADGE_SIZES = {
  sm: "size_sm",
  md: "size_md",
} as const;

export type ColorBadgeSize =
  (typeof COLOR_BADGE_SIZES)[keyof typeof COLOR_BADGE_SIZES];

type ColorBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  variant?: ColorBadgeVariant;
  size?: ColorBadgeSize;
};

export function ColorBadge({
  children,
  variant = COLOR_BADGE_VARIANTS.blueTag,
  size = COLOR_BADGE_SIZES.md,
  className,
  ...props
}: ColorBadgeProps) {
  return (
    <span
      className={clsx(styles.badge, styles[variant], styles[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}
