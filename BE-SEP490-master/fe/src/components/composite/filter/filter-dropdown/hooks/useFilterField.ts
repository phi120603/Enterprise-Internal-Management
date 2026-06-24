import { useFilterDropdownContext } from "../FilterDropdownContext";
import { type TableFilters } from "@/types";

export function useFilterField<
  TFilters extends TableFilters,
  K extends keyof TFilters,
>(key: K) {
  const { filters, setFilter } = useFilterDropdownContext<TFilters>();

  return {
    value: filters[key],
    set: (v: TFilters[K]) => setFilter(key, v),
  };
}
