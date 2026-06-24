import {
  DndContext,
  closestCenter,
  type DragStartEvent,
  type DragEndEvent,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragOverlay,
  PointerSensor,
} from "@dnd-kit/core";
import {
  SortableContext as DndSortableContext,
  verticalListSortingStrategy,
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useState } from "react";
import { SortableContext } from "./SortableContext";

type SortableListProviderProps<T> = {
  items: T[];
  setItems: (items: T[]) => void;
  getId: (item: T) => string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
};

export function SortableRoot<T>({
  items,
  setItems,
  getId,
  children,
  overlay,
}: SortableListProviderProps<T>) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const ids = items.map(getId);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);

    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((i) => getId(i) === active.id);
    const newIndex = items.findIndex((i) => getId(i) === over.id);

    const updated = arrayMove(items, oldIndex, newIndex);
    setItems(updated);
  }

  return (
    <SortableContext.Provider
      value={{
        items,
        ids,
        getId,
        setItems,
        activeId,
      }}
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <DndSortableContext items={ids} strategy={verticalListSortingStrategy}>
          {children}
        </DndSortableContext>

        <DragOverlay dropAnimation={null}>
          {activeId ? overlay : null}
        </DragOverlay>
      </DndContext>
    </SortableContext.Provider>
  );
}
