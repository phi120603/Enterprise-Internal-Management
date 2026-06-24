import { DateFilter } from "@/components/composite/filter/date-filter";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { type TableFilters } from "@/types";
import styles from "./DateFieldFilterItem.module.css";

type DateFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
> = {
  field: K;
};

export function DateFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
>({ field }: DateFieldFilterItemProps<TFilters, K>) {
  const { value, set } = useFilterField<TFilters, K>(field);

  return (
    <DateFilter
      value={value as never}
      onChange={(next) => set(next as TFilters[K])}
    >
      <div className={styles.dateFilter}>
        <DateFilter.Select />
        <DateFilter.Picker />
      </div>
    </DateFilter>
  );
}
