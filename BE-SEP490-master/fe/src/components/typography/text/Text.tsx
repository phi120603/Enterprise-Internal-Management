import React from "react";
import styles from "./Text.module.css";
import clsx from "clsx";

/* Variants map to size classes */
export const TEXT_SIZES = {
  xs: "size_xs",
  sm: "size_sm",
  base: "size_base",
  md: "size_md",
  lg: "size_lg",
  xl: "size_xl",
} as const;

export type TextSize = (typeof TEXT_SIZES)[keyof typeof TEXT_SIZES];

/* Weights */
export const TEXT_WEIGHTS = {
  regular: "weight_regular",
  medium: "weight_medium",
  mediumSemibold: "weight_medium_semibold",
  semibold: "weight_semibold",
  bold: "weight_bold",
} as const;

export type TextWeight = (typeof TEXT_WEIGHTS)[keyof typeof TEXT_WEIGHTS];

/* Tone (color) */
export const TEXT_TONES = {
  secondary: "tone_secondary",
  muted: "tone_muted",
  success: "tone_success",
  warning: "tone_warning",
  danger: "tone_danger",
  inherit: "tone_inherit",
} as const;

export type TextTone = (typeof TEXT_TONES)[keyof typeof TEXT_TONES];

type TextProps = {
  as?: React.ElementType;
  textSize?: TextSize;
  weight?: TextWeight;
  tone?: TextTone;
  truncate?: boolean;
  clamp?: 2 | 3;
  className?: string;
  children: React.ReactNode;
};

export function Text({
  as: Component = "span",
  textSize = TEXT_SIZES.base,
  weight = TEXT_WEIGHTS.regular,
  tone,
  truncate,
  clamp,
  className,
  children,
}: TextProps) {
  return (
    <Component
      className={clsx(
        styles.text,
        styles[textSize],
        styles[weight],
        tone && styles[tone],
        truncate && styles.truncate,
        clamp && styles[`clamp_${clamp}`],
        className,
      )}
    >
      {children}
    </Component>
  );
}
