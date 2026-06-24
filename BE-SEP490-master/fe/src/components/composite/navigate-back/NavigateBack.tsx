import { Text, TEXT_SIZES, TEXT_WEIGHTS, type TextSize, type TextWeight } from "../../typography/text";
import { Icon } from "../../ui/icon";
import { Link } from "../../ui/navigation";
import styles from "./NavigateBack.module.css";
import clsx from "clsx";

type NavigateBackProps = {
  backHref: string;
  backText: string;

  textSize?: TextSize;
  weight?: TextWeight;

  className?: string;
};

export function NavigateBack({
  backHref,
  backText,
  textSize = TEXT_SIZES.base,
  weight = TEXT_WEIGHTS.regular,
  className,
}: NavigateBackProps) {
  return (
    <Link to={backHref} className={clsx(styles.backLink, className)}>
      <Icon name="navigateBack" className={styles.backIcon} />

      <Text textSize={textSize} weight={weight} className={styles.backText}>
        {backText}
      </Text>
    </Link>
  );
}
