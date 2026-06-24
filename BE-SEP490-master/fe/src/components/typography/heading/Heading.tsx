import React from "react";
import clsx from "clsx";
import styles from "./Heading.module.css";
import { TEXT_WEIGHTS, type TextWeight } from "../text";

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  weight?: TextWeight;
  muted?: boolean;
  truncate?: boolean;
  clamp?: number;
};

export function Heading({
  level = 1,
  weight = TEXT_WEIGHTS.semibold,
  muted = false,
  truncate = false,
  clamp,
  className,
  style,
  children,
  ...props
}: HeadingProps) {
  const Tag: React.ElementType = `h${level}`;

  return (
    <Tag
      className={clsx(
        styles.heading,
        styles[`h${level}`],
        styles[weight],
        muted && styles.muted,
        truncate && styles.truncate,
        clamp && styles.clamp,
        className,
      )}
      style={clamp ? { ...style, ["--line-clamp" as any]: clamp } : style}
      {...props}
    >
      {children}
    </Tag>
  );
}
