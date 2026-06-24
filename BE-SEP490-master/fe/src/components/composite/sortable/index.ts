import { SortableRoot } from "./SortableRoot";
import { DragHandle } from "./drag-handle";
import { SortableItem } from "./sortable-item";
import { SortableOverlay } from "./sortable-overlay";

type SortableComponent = typeof SortableRoot & {
  Item: typeof SortableItem;
  Overlay: typeof SortableOverlay;
  DragHandle: typeof DragHandle;
};

const Sortable = SortableRoot as SortableComponent;
Sortable.Item = SortableItem;
Sortable.Overlay = SortableOverlay;
Sortable.DragHandle = DragHandle;

export { Sortable };
export { useSortable } from "./useSortable";
export { SortableDemo } from "./SortableDemo";
