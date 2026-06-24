import styles from "./SplitLeft.module.css";
import clsx from "clsx";

type SplitLeftProps = {
  children: React.ReactNode;
  className?: string;
};

export function SplitLeft({ children, className }: SplitLeftProps) {
  return <div className={clsx(styles.container, className)}>{children}</div>;
}
