import styles from "./DragOverlayItem.module.css";

type DragOverlayItemProps = {
  children: React.ReactNode;
};

export function DragOverlayItem({ children }: DragOverlayItemProps) {
  return <div className={styles.overlay}>{children}</div>;
}
