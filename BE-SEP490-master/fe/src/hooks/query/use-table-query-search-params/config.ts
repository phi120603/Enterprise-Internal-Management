import { type TableFilters } from "@/types";
import {
  type TableQuerySearchParamsConfig,
  type UseTableQuerySearchParamsOptions,
} from "./types";

export function createTableQuerySearchParamsConfig<
  TFilters extends TableFilters,
  TSort extends string = string,
>({
  syncPaginationWithSearchParams = true,
  syncFiltersWithSearchParams = false,
  syncSortsWithSearchParams = false,
  pageParamName = "page",
  pageSizeParamName = "pageSize",
  filterParamPrefix = "filter.",
  sortFieldParamName = "sortField",
  sortDirectionParamName = "sortDirection",
  filtersParamName = "filters",
  sortsParamName = "sorts",
}: Pick<
  UseTableQuerySearchParamsOptions<TFilters, TSort>,
  | "syncPaginationWithSearchParams"
  | "syncFiltersWithSearchParams"
  | "syncSortsWithSearchParams"
  | "pageParamName"
  | "pageSizeParamName"
  | "filterParamPrefix"
  | "sortFieldParamName"
  | "sortDirectionParamName"
  | "filtersParamName"
  | "sortsParamName"
>): TableQuerySearchParamsConfig {
  return {
    syncPaginationWithSearchParams,
    syncFiltersWithSearchParams,
    syncSortsWithSearchParams,
    pageParamName,
    pageSizeParamName,
    filterParamPrefix,
    sortFieldParamName,
    sortDirectionParamName,
    filtersParamName,
    sortsParamName,
  };
}