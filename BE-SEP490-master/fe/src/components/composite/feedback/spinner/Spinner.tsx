import React from "react";
import clsx from "clsx";
import styles from "./Spinner.module.css";

type SpinnerProps = React.HTMLAttributes<HTMLDivElement> & {
  size?: number | string;
  thickness?: number;
  inline?: boolean;
};

export function Spinner({
  size = "1.5rem",
  thickness = 2,
  inline = false,
  style,
  className,
  ...props
}: SpinnerProps) {
  return (
    <div
      className={clsx(styles.spinner, inline && styles.inline, className)}
      style={{
        width: size,
        height: size,
        borderWidth: thickness,
        ...style,
      }}
      {...props}
    />
  );
}
