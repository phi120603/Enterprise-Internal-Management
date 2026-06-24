import { type ComponentProps } from "react";
import clsx from "clsx";
import {
  Button,
  BUTTON_HEIGHTS,
  BUTTON_PADDINGS,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "../../../button";
import styles from "./RichToolbarButton.module.css";

type RichToolbarButtonProps = ComponentProps<typeof Button> & {
  active?: boolean;
};

export function RichToolbarButton({
  type = "button",
  variant = BUTTON_VARIANTS.ghost,
  radius = BUTTON_RADIUS.sm,
  height = BUTTON_HEIGHTS.sm,
  shadow = false,
  active,
  className,
  ...props
}: RichToolbarButtonProps) {
  return (
    <Button
      type={type}
      variant={variant}
      radius={radius}
      padding={BUTTON_PADDINGS.sm}
      height={height}
      shadow={shadow}
      className={clsx(styles.button, active && styles.active, className)}
      {...props}
    />
  );
}
