import styles from "./ContentsButton.module.css";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { Button, BUTTON_RADIUS, BUTTON_VARIANTS } from "../../button";
import clsx from "clsx";

type ContentsButtonProps = {
  className?: string;
  onClick?: () => void;
  active?: boolean;
};

export function ContentsButton({
  className,
  onClick,
  active,
}: ContentsButtonProps) {
  return (
    <Button
      onClick={onClick}
      radius={BUTTON_RADIUS.full}
      variant={BUTTON_VARIANTS.primaryGradient}
      icon
      shadow={false}
      className={clsx(styles.button, active && styles.active, className)}
    >
      <Icon name={ICON_KEYS.contents} className={styles.buttonIcon} />
    </Button>
  );
}
