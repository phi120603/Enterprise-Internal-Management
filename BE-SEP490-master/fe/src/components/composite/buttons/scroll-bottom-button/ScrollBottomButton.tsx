import styles from "./ScrollBottomButton.module.css";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { Button, BUTTON_RADIUS, BUTTON_VARIANTS } from "../../button";
import clsx from "clsx";

type ScrollBottomButtonProps = {
  className?: string;
  onClick?: () => void;
};

export function ScrollBottomButton({
  className,
  onClick,
}: ScrollBottomButtonProps) {
  return (
    <Button
      onClick={onClick}
      radius={BUTTON_RADIUS.full}
      variant={BUTTON_VARIANTS.primaryGradient}
      icon
      shadow={false}
      className={clsx(styles.button, className)}
    >
      <Icon name={ICON_KEYS.scrollBottom} className={styles.buttonIcon} />
    </Button>
  );
}
