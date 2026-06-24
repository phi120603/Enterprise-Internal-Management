import clsx from "clsx";
import styles from "./Icon.module.css";
import { ICONS, type IconKey } from "./icons";
import { COLOR_TOKENS, type ColorToken } from "@/data/constants/ui/tokens";
import { type SVGProps } from "react";

export type IconProps = {
  name: IconKey;
  size?: number;
  color?: ColorToken | string;
  className?: string;
} & Omit<SVGProps<SVGSVGElement>, "width" | "height" | "color">;

export function Icon({
  name,
  size,
  color,
  className,
  style,
  ...props
}: IconProps) {
  const Component = ICONS[name];

  if (!Component) {
    if (import.meta.env.DEV) {
      console.warn(`Icon "${name}" not found.`);
    }
    return null;
  }

  const resolvedColor =
    color && color in COLOR_TOKENS ? COLOR_TOKENS[color as ColorToken] : color;

  return (
    <Component
      aria-hidden
      focusable="false"
      className={clsx(styles.root, className)}
      style={{
        width: size ? size : undefined,
        height: size ? size : undefined,
        color: resolvedColor,
        ...style,
      }}
      {...props}
    />
  );
}
