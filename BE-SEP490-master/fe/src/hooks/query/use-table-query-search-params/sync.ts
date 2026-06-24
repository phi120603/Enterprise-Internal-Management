import { type TableFilters } from "@/types";
import {
  syncTableFiltersSearchParams,
  syncTablePaginationSearchParams,
  syncTableSortsSearchParams,
} from "@/utils";
import {
  type BuildNextTableQuerySearchParamsArgs,
  type SyncTableQueryStateFromSearchParamsArgs,
} from "./types";

export function syncTableQueryStateFromSearchParams<
  TFilters extends TableFilters,
  TSort extends string = string,
>({
  didSearchParamsChange,
  isInternalSearchParamsSync,
  config,
  currentPage,
  currentPageSize,
  currentFilters,
  currentSorts,
  targetPage,
  targetPageSize,
  targetFilters,
  targetSorts,
  areFiltersEqual,
  areSortsEqual,
  updateFilters,
  updateSorts,
  setPagination,
}: SyncTableQueryStateFromSearchParamsArgs<TFilters, TSort>) {
  if (!didSearchParamsChange || isInternalSearchParamsSync) {
    return;
  }

  if (
    config.syncFiltersWithSearchParams &&
    !areFiltersEqual(currentFilters, targetFilters)
  ) {
    updateFilters(targetFilters, { resetPage: false });
  }

  if (
    config.syncSortsWithSearchParams &&
    !areSortsEqual(currentSorts, targetSorts)
  ) {
    updateSorts(targetSorts, { resetPage: false });
  }

  if (
    config.syncPaginationWithSearchParams &&
    (currentPage !== targetPage || currentPageSize !== targetPageSize)
  ) {
    setPagination(targetPage, targetPageSize);
  }
}

export function buildNextTableQuerySearchParams<
  TFilters extends TableFilters,
  TSort extends string = string,
>({
  didSearchParamsChange,
  isInternalSearchParamsSync,
  searchParams,
  config,
  page,
  pageSize,
  filters,
  sorts,
}: BuildNextTableQuerySearchParamsArgs<
  TFilters,
  TSort
>): URLSearchParams | null {
  if (didSearchParamsChange && !isInternalSearchParamsSync) {
    return null;
  }

  let shouldUpdate = false;
  const nextSearchParams = new URLSearchParams(searchParams);

  if (config.syncPaginationWithSearchParams) {
    shouldUpdate =
      syncTablePaginationSearchParams(
        nextSearchParams,
        { page, pageSize },
        {
          pageParamName: config.pageParamName,
          pageSizeParamName: config.pageSizeParamName,
        },
      ) || shouldUpdate;
  }

  if (config.syncFiltersWithSearchParams) {
    shouldUpdate =
      syncTableFiltersSearchParams(nextSearchParams, filters, {
        filterParamPrefix: config.filterParamPrefix,
        legacyFiltersParamName: config.filtersParamName,
      }) || shouldUpdate;
  }

  if (config.syncSortsWithSearchParams) {
    shouldUpdate =
      syncTableSortsSearchParams(nextSearchParams, sorts, {
        sortFieldParamName: config.sortFieldParamName,
        sortDirectionParamName: config.sortDirectionParamName,
        legacySortsParamName: config.sortsParamName,
      }) || shouldUpdate;
  }

  return shouldUpdate ? nextSearchParams : null;
}
