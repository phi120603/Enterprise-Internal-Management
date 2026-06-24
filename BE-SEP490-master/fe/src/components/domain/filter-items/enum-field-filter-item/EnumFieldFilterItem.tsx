import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { type SelectOption } from "@/components/composite/select-field";
import { type TableFilters } from "@/types";

type EnumFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
  TValue extends string | number | undefined,
> = {
  field: K;
  options: readonly SelectOption<TValue>[];
};

export function EnumFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
  TValue extends string | number | undefined,
>({ field, options }: EnumFieldFilterItemProps<TFilters, K, TValue>) {
  const { value, set } = useFilterField<TFilters, K>(field);

  return (
    <EnumSelectFilter
      options={options}
      value={value as TValue | undefined}
      onChange={(nextValue) => set(nextValue as TFilters[K])}
    />
  );
}
