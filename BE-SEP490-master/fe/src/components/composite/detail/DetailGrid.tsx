import styles from "./DetailGrid.module.css";
import clsx from "clsx";

type DetailGridProps = {
  children: React.ReactNode;
  fillHeight?: boolean;
  className?: string;
};

export function DetailGrid({
  children,
  fillHeight = true,
  className,
}: DetailGridProps) {
  return (
    <div
      className={clsx(styles.grid, fillHeight && styles.fillHeight, className)}
    >
      {children}
    </div>
  );
}
