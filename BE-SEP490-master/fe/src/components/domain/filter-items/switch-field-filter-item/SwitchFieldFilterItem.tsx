import { SwitchFilter } from "@/components/composite/filter/switch-filter/SwitchFilter";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { type TableFilters } from "@/types";

type SwitchFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
> = {
  field: K;
  /**
   * Keep existing tri-state semantics for boolean filters:
   * false can be mapped to undefined (reset) when desired.
   */
  resetWhenFalse?: boolean;
};

export function SwitchFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
>({ field, resetWhenFalse = true }: SwitchFieldFilterItemProps<TFilters, K>) {
  const { value, set } = useFilterField<TFilters, K>(field);

  return (
    <SwitchFilter
      value={(value as boolean | undefined) ?? false}
      onChange={(next) =>
        set((resetWhenFalse ? next || undefined : next) as TFilters[K])
      }
    />
  );
}
