import {
  NavLink as RouterNavLink,
  type NavLinkProps as RouterNavLinkProps,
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

export type NavLinkProps = {
  textSize?: LinkTextSize;
  weight?: LinkTextWeight;

  asButton?: boolean;
  buttonVariant?: LinkButtonVariant;
  buttonRadius?: LinkButtonRadius;
  icon?: boolean;

  disabled?: boolean;
  className?: string;

  children?: React.ReactNode;
} & Omit<RouterNavLinkProps, "children">;

export function NavLink({
  textSize = LINK_TEXT_SIZES.base,
  weight = LINK_TEXT_WEIGHTS.regular,
  asButton = false,
  buttonVariant = LINK_BUTTON_VARIANTS.primary,
  buttonRadius = LINK_BUTTON_RADIUS.md,
  icon = false,
  disabled = false,
  className,
  onClick,
  ...props
}: NavLinkProps) {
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
      emitNavigationIntent(targetPath);
    }
  };

  return (
    <RouterNavLink
      {...props}
      aria-disabled={disabled || undefined}
      onClick={handleClick}
      className={({ isActive }) =>
        clsx(
          styles.link,
          styles[textSize],
          styles[weight],

          asButton && styles.button,
          asButton && styles[buttonVariant],
          asButton && styles[buttonRadius],
          asButton && icon && styles.icon,

          isActive && styles.active,

          disabled && styles.disabled,

          className,
        )
      }
    />
  );
}
