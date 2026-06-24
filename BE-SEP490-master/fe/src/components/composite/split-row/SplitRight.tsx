import styles from "./SplitRight.module.css";
import clsx from "clsx";

type SplitRightProps = {
  children: React.ReactNode;
  className?: string;
};

export function SplitRight({ children, className }: SplitRightProps) {
  return <div className={clsx(styles.container, className)}>{children}</div>;
}
