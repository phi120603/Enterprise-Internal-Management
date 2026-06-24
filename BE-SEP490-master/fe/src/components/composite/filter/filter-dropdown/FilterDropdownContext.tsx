import { createContext, useContext } from "react";
import { type TableFilters } from "@/types";

type FilterDropdownContextBase = {
  filters: TableFilters;
  setFilter: (key: string, value: unknown) => void;
  reset: () => void;
  apply: () => void;
  activeCount: number;
  autoApply: boolean;
};

export const FilterDropdownContext =
  createContext<FilterDropdownContextBase | null>(null);

export type FilterDropdownContextType<TFilters extends TableFilters> = {
  filters: TFilters;
  setFilter: <K extends keyof TFilters>(key: K, value: TFilters[K]) => void;
  reset: () => void;
  apply: () => void;
  activeCount: number;
  autoApply: boolean;
};

export function useFilterDropdownContext<TFilters extends TableFilters>() {
  const context = useContext(FilterDropdownContext);

  if (!context) {
    throw new Error(
      "Filter dropdown components must be used within FilterDropdown",
    );
  }

  return context as unknown as FilterDropdownContextType<TFilters>;
}
