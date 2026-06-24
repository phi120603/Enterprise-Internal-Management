import { Input } from "@/components/composite/input";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { type TableFilters } from "@/types";

type NumberFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
> = {
  field: K;
  min?: number;
};

export function NumberFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
>({ field, min = 1 }: NumberFieldFilterItemProps<TFilters, K>) {
  const { value, set } = useFilterField<TFilters, K>(field);

  return (
    <Input
      type="number"
      min={min}
      value={(value as number | undefined) ?? ""}
      onChange={(event) =>
        set(
          (event.target.value
            ? Number(event.target.value)
            : undefined) as TFilters[K],
        )
      }
    />
  );
}
