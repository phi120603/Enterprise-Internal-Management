import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { type TableFilters } from "@/types";

type StringFieldFilterItemProps<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
> = {
  field: K;
};

export function StringFieldFilterItem<
  TFilters extends TableFilters,
  K extends keyof TFilters & string,
>({ field }: StringFieldFilterItemProps<TFilters, K>) {
  const filter = useStringFilter<TFilters, K>(field);
  return <SearchFilter {...filter} />;
}
