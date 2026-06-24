import { Heading } from "../../typography/heading";
import styles from "./PageTitle.module.css";
import clsx from "clsx";
import { NavigateBack } from "../navigate-back/NavigateBack";

type PageTitleProps = {
  title: string;
  backHref?: string;
  backText?: string;
  className?: string;
};

export function PageTitle({
  title,
  backHref,
  backText,
  className,
}: PageTitleProps) {
  return (
    <div className={clsx(styles.wrapper, className)}>
      {backHref && backText && (
        <NavigateBack backHref={backHref} backText={backText} />
      )}

      <Heading level={1} className={styles.title}>
        {title}
      </Heading>
    </div>
  );
}
