import { createContext, useContext } from "react";
import { type DraggableAttributes } from "@dnd-kit/core";
import { useSortable } from "@dnd-kit/sortable";

type SyntheticListenerMap = ReturnType<typeof useSortable>["listeners"];

export type SortableItemContextType = {
  attributes: DraggableAttributes;
  listeners: SyntheticListenerMap | undefined;
  setActivatorNodeRef: (node: HTMLElement | null) => void;
};

export const SortableItemContext =
  createContext<SortableItemContextType | null>(null);

export function useSortableItemContext() {
  const ctx = useContext(SortableItemContext);

  if (!ctx) {
    throw new Error("DragHandle must be used inside SortableItem");
  }

  return ctx;
}
