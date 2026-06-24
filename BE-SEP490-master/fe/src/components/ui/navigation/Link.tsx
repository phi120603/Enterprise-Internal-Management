import {
  Link as RouterLink,
  type LinkProps as RouterLinkProps,
  useLocation,
} from "react-router-dom";
import clsx from "clsx";
import styles from "./Navigation.module.css";
import { emitNavigationIntent } from "@/utils/navigation-intent.util";
import {
  type LinkTextSize,
  type LinkTextWeight,
  type LinkButtonVariant,
  LINK_TEXT_SIZES,
  LINK_TEXT_WEIGHTS,
  LINK_BUTTON_VARIANTS,
  type LinkButtonRadius,
  LINK_BUTTON_RADIUS,
} from "./Anchor";

export type LinkProps = {
  textSize?: LinkTextSize;
  weight?: LinkTextWeight;

  asButton?: boolean;
  buttonVariant?: LinkButtonVariant;
  buttonRadius?: LinkButtonRadius;
  icon?: boolean;

  disabled?: boolean;
  className?: string;
} & RouterLinkProps;

export function Link({
  textSize = LINK_TEXT_SIZES.base,
  weight = LINK_TEXT_WEIGHTS.regular,
  asButton = false,
  buttonVariant = LINK_BUTTON_VARIANTS.primaryGradient,
  buttonRadius = LINK_BUTTON_RADIUS.md,
  icon = false,
  disabled = false,
  className,
  onClick,
  ...props
}: LinkProps) {
  const location = useLocation();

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

    const targetPath =
      typeof props.to === "string" ? props.to : props.to?.pathname;
    const isSamePage = targetPath === location.pathname;

    if (!isSamePage) {
      // Broadcast target pathname so layouts and nav can switch optimistically.
      emitNavigationIntent(targetPath);
    }
  };

  return (
    <RouterLink
      {...props}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      className={clsx(
        styles.link,
        styles[textSize],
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
