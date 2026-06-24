import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SortableItemContext } from "./SortableItemContext";
import styles from "./SortableItem.module.css";

type SortableItemProps = {
  id: string;
  children: React.ReactNode;
};

export function SortableItem({ id, children }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.35 : 1,
  };

  return (
    <SortableItemContext.Provider
      value={{
        attributes,
        listeners,
        setActivatorNodeRef,
      }}
    >
      <div ref={setNodeRef} style={style} className={styles.sortableItem}>
        {children}
      </div>
    </SortableItemContext.Provider>
  );
}
