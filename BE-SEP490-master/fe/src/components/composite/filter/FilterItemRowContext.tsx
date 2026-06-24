import { createContext, useContext } from "react";
import { type ComponentHandle } from "@/types";

type FilterItemRowContextType = {
  register: (handle: ComponentHandle | null) => void;
};

export const FilterItemRowContext =
  createContext<FilterItemRowContextType | null>(null);

export function useFilterItemRowContext() {
  return useContext(FilterItemRowContext);
}
