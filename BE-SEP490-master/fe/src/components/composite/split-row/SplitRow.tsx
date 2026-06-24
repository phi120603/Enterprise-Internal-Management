import styles from "./SplitRow.module.css";
import clsx from "clsx";

type SplitRowProps = {
  children: React.ReactNode;
  className?: string;
};

export function SplitRow({ children, className }: SplitRowProps) {
  return <div className={clsx(styles.container, className)}>{children}</div>;
}
