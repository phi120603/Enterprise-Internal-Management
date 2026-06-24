import { NumberRangeFilter } from "@/components/composite/filter/number-range-filter";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { type TableFilters } from "@/types";

type NumberRangeFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
> = {
  field: K;
  min?: number;
  step?: number;
};

export function NumberRangeFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
>({ field, min = 0, step = 1 }: NumberRangeFieldFilterItemProps<TFilters, K>) {
  const { value, set } = useFilterField<TFilters, K>(field);

  return (
    <NumberRangeFilter
      value={value as never}
      onChange={(next) => set(next as TFilters[K])}
      min={min}
      step={step}
    />
  );
}
