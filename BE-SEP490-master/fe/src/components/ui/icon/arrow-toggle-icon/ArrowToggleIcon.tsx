import clsx from "clsx";
import { Icon, type IconProps } from "../Icon";
import { ICON_KEYS } from "../icons";
import styles from "./ArrowToggleIcon.module.css";

type ArrowToggleIconProps = Omit<IconProps, "name"> & {
  open?: boolean;
};

export function ArrowToggleIcon({
  open,
  className,
  ...props
}: ArrowToggleIconProps) {
  return (
    <span className={clsx(styles.arrow, open && styles.open, className)}>
      <Icon name={ICON_KEYS.sidebarArrow} {...props} />
    </span>
  );
}
