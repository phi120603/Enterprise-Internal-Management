import { useState } from "react";

export function useSelectionSet<T>(items: T[] = []) {
  const [selected, setSelected] = useState<Set<T>>(new Set());

  const allSelected = items.length > 0 && selected.size === items.length;

  function isSelected(item: T) {
    return selected.has(item);
  }

  function select(item: T) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.add(item);
      return next;
    });
  }

  function unselect(item: T) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(item);
      return next;
    });
  }

  function toggle(item: T) {
    setSelected((prev) => {
      const next = new Set(prev);

      if (next.has(item)) next.delete(item);
      else next.add(item);

      return next;
    });
  }

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(items));
  }

  function clear() {
    setSelected(new Set());
  }

  return {
    selected,
    isSelected,
    select,
    unselect,
    toggle,
    toggleAll,
    clear,
    allSelected,
  };
}
