import { useSortableContext } from "./SortableContext";

export function useSortable<T>() {
  const ctx = useSortableContext<T>();

  return {
    ...ctx,

    getItemById(id: string) {
      return ctx.items.find((i) => ctx.getId(i) === id);
    },
  };
}
