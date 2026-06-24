import clsx from "clsx";
import styles from "./Navigation.module.css";
import { emitNavigationIntent } from "@/utils/navigation-intent.util";

export const LINK_TEXT_SIZES = {
  xs: "size_xs",
  sm: "size_sm",
  base: "size_base",
  md: "size_md",
  lg: "size_lg",
  xl: "size_xl",
} as const;

export type LinkTextSize =
  (typeof LINK_TEXT_SIZES)[keyof typeof LINK_TEXT_SIZES];

export const LINK_TEXT_WEIGHTS = {
  regular: "weight_regular",
  medium: "weight_medium",
  mediumSemibold: "weight_medium_semibold",
  semibold: "weight_semibold",
  bold: "weight_bold",
} as const;

export type LinkTextWeight =
  (typeof LINK_TEXT_WEIGHTS)[keyof typeof LINK_TEXT_WEIGHTS];

export const LINK_BUTTON_VARIANTS = {
  primary: "variant_primary",
  primaryGradient: "variant_primary_gradient",
  success: "variant_success",
  danger: "variant_danger",
  ghost: "variant_ghost",
} as const;

export type LinkButtonVariant =
  (typeof LINK_BUTTON_VARIANTS)[keyof typeof LINK_BUTTON_VARIANTS];

export const LINK_BUTTON_RADIUS = {
  none: "radius_none",
  sm: "radius_sm",
  md: "radius_md",
  lg: "radius_lg",
  full: "radius_full",
} as const;

export type LinkButtonRadius =
  (typeof LINK_BUTTON_RADIUS)[keyof typeof LINK_BUTTON_RADIUS];

function isInternalSameTabNavigation(
  href: React.AnchorHTMLAttributes<HTMLAnchorElement>["href"],
  external: boolean,
) {
  if (external || !href || typeof href !== "string") {
    return false;
  }

  if (href.startsWith("/")) {
    return true;
  }

  if (href.startsWith("http://") || href.startsWith("https://")) {
    return href.startsWith(window.location.origin);
  }

  return false;
}

type AnchorProps = {
  TextSize?: LinkTextSize;
  weight?: LinkTextWeight;

  asButton?: boolean;
  buttonVariant?: LinkButtonVariant;
  buttonRadius?: LinkButtonRadius;
  icon?: boolean;

  disabled?: boolean;
  external?: boolean;
  className?: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Anchor({
  TextSize = LINK_TEXT_SIZES.base,
  weight = LINK_TEXT_WEIGHTS.regular,
  asButton = false,
  buttonVariant = LINK_BUTTON_VARIANTS.primary,
  buttonRadius = LINK_BUTTON_RADIUS.md,
  icon = false,
  disabled = false,
  external = false,
  className,
  onClick,
  href,
  ...props
}: AnchorProps) {
  const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
    if (disabled) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    onClick?.(e);

    if (e.defaultPrevented) {
      return;
    }

    if (isInternalSameTabNavigation(href, external)) {
      const targetPath =
        typeof href === "string" && href.startsWith("/")
          ? href.split("?")[0].split("#")[0]
          : undefined;
      const isSamePage = targetPath === window.location.pathname;

      if (!isSamePage) {
        emitNavigationIntent(targetPath);
      }
    }
  };

  return (
    <a
      {...props}
      href={href}
      {...(external && !disabled
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      className={clsx(
        styles.link,
        styles[TextSize],
        styles[weight],

        asButton && styles.button,
        asButton && styles[buttonVariant],
        asButton && styles[buttonRadius],
        asButton && icon && styles.icon,

        disabled && styles.disabled,

        className,
      )}
    />
  );
}
