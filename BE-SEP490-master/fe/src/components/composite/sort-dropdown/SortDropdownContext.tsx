import { createContext, useContext } from "react";
import { type Sort, type SortDirection } from "@/types";
import { type SortConfig } from "@/types";

type SortDropdownContextBase = {
  config: SortConfig<string>[];
  sorts: Sort<string>[];
  setSort: (field: string, direction: SortDirection | null) => void;
  setSorts: (newSorts: Sort<any>[]) => void;
  reset: () => void;
  apply: () => void;
  activeCount: number;
  autoApply: boolean;
};

export const SortDropdownContext =
  createContext<SortDropdownContextBase | null>(null);

export type SortDropdownContextType<TSort extends string> = {
  config: SortConfig<TSort>[];
  sorts: Sort<TSort>[];
  setSort: (field: TSort, direction: SortDirection | null) => void;
  setSorts: (newSorts: Sort<TSort>[]) => void;
  reset: () => void;
  apply: () => void;
  activeCount: number;
  autoApply: boolean;
};

export function useSortDropdownContext<TSort extends string>() {
  const context = useContext(SortDropdownContext);

  if (!context) {
    throw new Error(
      "Sort dropdown components must be used within SortDropdown",
    );
  }

  return context as unknown as SortDropdownContextType<TSort>;
}
