import { useState } from "react";

export function useSelection<T>(items: T[] = []) {
  const [selected, setSelected] = useState<T[]>([]);

  const allSelected = items.length > 0 && selected.length === items.length;

  function isSelected(item: T) {
    return selected.includes(item);
  }

  function select(item: T) {
    setSelected((prev) => (prev.includes(item) ? prev : [...prev, item]));
  }

  function unselect(item: T) {
    setSelected((prev) => prev.filter((i) => i !== item));
  }

  function toggle(item: T) {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  }

  function toggleAll() {
    setSelected(allSelected ? [] : items);
  }

  function clear() {
    setSelected([]);
  }

  return {
    selected,
    setSelected,
    isSelected,
    select,
    unselect,
    toggle,
    toggleAll,
    clear,
    allSelected,
  };
}
