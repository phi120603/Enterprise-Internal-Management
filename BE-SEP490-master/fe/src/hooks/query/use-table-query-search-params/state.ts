import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type TableFilters } from "@/types";
import {
  getTableFiltersFromSearchParams,
  getTablePaginationFromSearchParams,
  getTableSortsFromSearchParams,
} from "@/utils";
import {
  type ResolvedTableQuerySearchParamsState,
  type ResolveTableQuerySearchParamsStateArgs,
} from "./types";

export function resolveTableQuerySearchParamsState<
  TFilters extends TableFilters,
  TSort extends string = string,
>({
  searchParams,
  config,
  initialPage,
  initialPageSize,
  initialFilters,
  initialSorts,
  deserializeFilters,
}: ResolveTableQuerySearchParamsStateArgs<
  TFilters,
  TSort
>): ResolvedTableQuerySearchParamsState<TFilters, TSort> {
  const initialPaginationFromSearchParams =
    config.syncPaginationWithSearchParams
      ? getTablePaginationFromSearchParams(searchParams, {
          pageParamName: config.pageParamName,
          pageSizeParamName: config.pageSizeParamName,
        })
      : { page: undefined, pageSize: undefined };

  const rawFiltersFromSearchParams = config.syncFiltersWithSearchParams
    ? getTableFiltersFromSearchParams<TFilters>(searchParams, {
        filterParamPrefix: config.filterParamPrefix,
        legacyFiltersParamName: config.filtersParamName,
      })
    : undefined;

  const initialFiltersFromSearchParams =
    rawFiltersFromSearchParams && deserializeFilters
      ? deserializeFilters(rawFiltersFromSearchParams)
      : rawFiltersFromSearchParams;

  const initialSortsFromSearchParams = config.syncSortsWithSearchParams
    ? getTableSortsFromSearchParams<TSort>(searchParams, {
        sortFieldParamName: config.sortFieldParamName,
        sortDirectionParamName: config.sortDirectionParamName,
        legacySortsParamName: config.sortsParamName,
      })
    : undefined;

  return {
    initialPage: initialPaginationFromSearchParams.page ?? initialPage,
    initialPageSize:
      initialPaginationFromSearchParams.pageSize ?? initialPageSize,
    initialFilters: initialFiltersFromSearchParams ?? initialFilters,
    initialSorts: initialSortsFromSearchParams ?? initialSorts,
    targetPage:
      initialPaginationFromSearchParams.page ?? initialPage ?? DEFAULT_PAGE,
    targetPageSize:
      initialPaginationFromSearchParams.pageSize ??
      initialPageSize ??
      DEFAULT_PAGE_SIZE,
    targetFilters: initialFiltersFromSearchParams ?? initialFilters,
    targetSorts: initialSortsFromSearchParams ?? initialSorts ?? [],
  };
}
