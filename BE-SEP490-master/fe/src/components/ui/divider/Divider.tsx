import clsx from "clsx";
import styles from "./Divider.module.css";

export const DIVIDER_ORIENTATION = {
  horizontal: "horizontal",
  vertical: "vertical",
} as const;

export type DividerOrientation =
  (typeof DIVIDER_ORIENTATION)[keyof typeof DIVIDER_ORIENTATION];

export const DIVIDER_SIZE = {
  full: "full",
  fixed: "fixed",
} as const;

export type DividerSize = (typeof DIVIDER_SIZE)[keyof typeof DIVIDER_SIZE];

export const DIVIDER_THICKNESS = {
  sm: "sm",
  md: "md",
  lg: "lg",
} as const;

export type DividerThickness =
  (typeof DIVIDER_THICKNESS)[keyof typeof DIVIDER_THICKNESS];

type DividerProps = {
  orientation?: DividerOrientation;
  size?: DividerSize;
  thickness?: DividerThickness;
  className?: string;
};

export function Divider({
  orientation = DIVIDER_ORIENTATION.horizontal,
  size = DIVIDER_SIZE.full,
  thickness = DIVIDER_THICKNESS.sm,
  className,
}: DividerProps) {
  return (
    <div
      className={clsx(
        styles.divider,
        styles[orientation],
        styles[size],
        styles[thickness],
        className,
      )}
      role="separator"
    />
  );
}
