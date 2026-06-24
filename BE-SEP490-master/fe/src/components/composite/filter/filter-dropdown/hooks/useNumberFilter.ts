import { useFilterField } from "./useFilterField";
import { type TableFilters } from "@/types";

export function useNumberFilter<
  TFilters extends TableFilters,
  K extends keyof TFilters = keyof TFilters,
>(key: K) {
  const { value, set } = useFilterField<TFilters, K>(key);

  return {
    value: value as number | undefined,
    onChange: (v: number | undefined) => set(v as TFilters[K]),
  };
}
