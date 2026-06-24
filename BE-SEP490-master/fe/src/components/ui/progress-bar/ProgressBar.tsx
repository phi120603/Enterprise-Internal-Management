import { clampPercent } from "@/utils";
import styles from "./ProgressBar.module.css";
import clsx from "clsx";

export const PROGRESS_BAR_SIZES = {
  xs: "size_xs",
  sm: "size_sm",
  md: "size_md",
} as const;

export type ProgressBarSize =
  (typeof PROGRESS_BAR_SIZES)[keyof typeof PROGRESS_BAR_SIZES];

export const PROGRESS_BAR_COLORS = {
  primary: "color_primary",
  success: "color_success",
  warning: "color_warning",
  danger: "color_danger",
} as const;

export type ProgressBarColor =
  (typeof PROGRESS_BAR_COLORS)[keyof typeof PROGRESS_BAR_COLORS];

type ProgressBarProps = {
  value: number;
  size?: ProgressBarSize;
  color?: ProgressBarColor;
  className?: string;
};

export function ProgressBar({
  value,
  size = PROGRESS_BAR_SIZES.sm,
  color = PROGRESS_BAR_COLORS.primary,
  className,
}: ProgressBarProps) {
  const percent = clampPercent(value);

  return (
    <div
      className={clsx(styles.track, styles[size], className)}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={clsx(styles.fill, styles[color])}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
