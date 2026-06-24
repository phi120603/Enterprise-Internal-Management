import { createContext, useContext } from "react";

export type SortableContextType<T> = {
  items: T[];
  ids: string[];
  getId: (item: T) => string;
  setItems: (items: T[]) => void;
  activeId: string | null;
};

export const SortableContext = createContext<SortableContextType<any> | null>(
  null,
);

export function useSortableContext<T>() {
  const ctx = useContext(SortableContext);

  if (!ctx) {
    throw new Error("useSortableContext must be used inside SortableProvider");
  }

  return ctx as SortableContextType<T>;
}
