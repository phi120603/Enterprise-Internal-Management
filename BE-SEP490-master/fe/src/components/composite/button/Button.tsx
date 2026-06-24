import { forwardRef } from "react";
import { type ButtonHTMLAttributes } from "react";
import { Spinner } from "../feedback/spinner/Spinner";
import styles from "./Button.module.css";
import clsx from "clsx";

export const BUTTON_VARIANTS = {
  primary: "variant_primary",
  primaryGradient: "variant_primary_gradient",
  success: "variant_success",
  danger: "variant_danger",
  ghost: "variant_ghost",
} as const;

export type ButtonVariant =
  (typeof BUTTON_VARIANTS)[keyof typeof BUTTON_VARIANTS];

export const BUTTON_RADIUS = {
  none: "radius_none",
  sm: "radius_sm",
  md: "radius_md",
  lg: "radius_lg",
  full: "radius_full",
} as const;

export type ButtonRadius = (typeof BUTTON_RADIUS)[keyof typeof BUTTON_RADIUS];

export const BUTTON_HEIGHTS = {
  sm: "height_sm",
  md: "height_md",
  lg: "height_lg",
  fit: "height_fit",
} as const;

export type ButtonHeight = (typeof BUTTON_HEIGHTS)[keyof typeof BUTTON_HEIGHTS];

export const BUTTON_PADDINGS = {
  none: "padding_none",
  sm: "padding_sm",
  md: "padding_md",
  lg: "padding_lg",
  xl: "padding_xl",
} as const;

export type ButtonPadding =
  (typeof BUTTON_PADDINGS)[keyof typeof BUTTON_PADDINGS];

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: boolean;
  radius?: ButtonRadius;
  height?: ButtonHeight;
  padding?: ButtonPadding;
  fullWidth?: boolean;
  loading?: boolean;
  shadow?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      children,
      variant = BUTTON_VARIANTS.primaryGradient,
      icon = false,
      radius = BUTTON_RADIUS.md,
      height = icon ? BUTTON_HEIGHTS.md : BUTTON_HEIGHTS.fit,
      padding = icon ? BUTTON_PADDINGS.none : BUTTON_PADDINGS.md,
      fullWidth = false,
      loading = false,
      disabled,
      shadow = true,
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={clsx(
          styles.button,
          styles[variant],
          icon && styles.icon,
          styles[radius],
          styles[height],
          styles[padding],
          shadow && styles.shadow,
          {
            [styles.fullWidth]: fullWidth,
            [styles.loading]: loading,
            [styles.disabled]: disabled,
          },
          className,
        )}
        {...props}
      >
        {loading && (
          <Spinner size="1em" thickness={2} inline className={styles.spinner} />
        )}

        <span className={styles.content}>{children}</span>
      </button>
    );
  },
);
