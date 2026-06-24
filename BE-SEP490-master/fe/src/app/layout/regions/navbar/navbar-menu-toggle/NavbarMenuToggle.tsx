import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_HEIGHTS,
  BUTTON_PADDINGS,
} from "@/components/composite/button";
import { Icon } from "@/components/ui/icon";
import clsx from "clsx";
import styles from "./NavbarMenuToggle.module.css";

type NavbarMenuToggleProps = {
  onToggle?: () => void;
  buttonClassName?: string;
  iconClassName?: string;
};

export function NavbarMenuToggle({
  onToggle,
  buttonClassName,
  iconClassName,
}: NavbarMenuToggleProps) {
  return (
    <Button
      variant={BUTTON_VARIANTS.ghost}
      height={BUTTON_HEIGHTS.md}
      padding={BUTTON_PADDINGS.none}
      icon
      onClick={onToggle}
      aria-label="Toggle sidebar"
      className={clsx(styles.menuButton, buttonClassName)}
    >
      <Icon name="menu" className={clsx(styles.icon, iconClassName)} />
    </Button>
  );
}
