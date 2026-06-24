import { useSortableContext } from "../SortableContext";
import { DragOverlayItem } from "./DragOverlayItem";

type SortableOverlayProps<T> = {
  renderItem: (item: T) => React.ReactNode;
};

export function SortableOverlay<T>({ renderItem }: SortableOverlayProps<T>) {
  const { items, getId, activeId } = useSortableContext<T>();

  if (!activeId) return null;

  const activeItem = items.find((i) => getId(i) === activeId);
  if (!activeItem) return null;

  return <DragOverlayItem>{renderItem(activeItem)}</DragOverlayItem>;
}
