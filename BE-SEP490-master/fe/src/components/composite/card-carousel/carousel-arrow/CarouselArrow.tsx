import { ICON_KEYS, Icon } from "../../../ui/icon";
import { Button, BUTTON_VARIANTS } from "../../button/Button";
import styles from "./CarouselArrow.module.css";
import clsx from "clsx";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type CarouselArrowProps = {
  direction: "left" | "right";
  onClick: () => void;
} & React.ButtonHTMLAttributes<HTMLDivElement>;

export function CarouselArrow({
  direction,
  onClick,
  ...rest
}: CarouselArrowProps) {
  const icon =
    direction === "left" ? ICON_KEYS.carouselBack : ICON_KEYS.carouselForward;
  const ariaLabel =
    direction === "left"
      ? translateKey(LOCALE_KEYS.common.carouselPreviousItem)
      : translateKey(LOCALE_KEYS.common.carouselNextItem);

  return (
    <div {...rest}>
      <Button
        icon
        variant={BUTTON_VARIANTS.ghost}
        shadow={false}
        className={clsx(styles.arrowButton)}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        <Icon name={icon} className={styles.buttonIcon} />
      </Button>
    </div>
  );
}
