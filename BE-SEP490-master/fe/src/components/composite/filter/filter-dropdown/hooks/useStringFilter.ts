import { useFilterField } from "./useFilterField";
import { type TableFilters } from "@/types";

export function useStringFilter<
  TFilters extends TableFilters,
  K extends keyof TFilters = keyof TFilters,
>(key: K) {
  const { value, set } = useFilterField<TFilters, K>(key);

  return {
    value: (value ?? "") as string,
    onChange: (v: string) => set(v as TFilters[K]),
  };
}
