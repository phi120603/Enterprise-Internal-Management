import { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { type TableFilters } from "@/types";
import { useTableQuery } from "./useTableQuery";
import {
  buildNextTableQuerySearchParams,
  createTableQuerySearchParamsConfig,
  resolveTableQuerySearchParamsState,
  syncTableQueryStateFromSearchParams,
  type UseTableQuerySearchParamsOptions,
} from "./use-table-query-search-params";

export function useTableQuerySearchParams<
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
  initialPage,
  initialPageSize,
  initialFilters,
  initialSorts,
  deserializeFilters,
  ...options
}: UseTableQuerySearchParamsOptions<TFilters, TSort>) {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const previousSearchParamsRef = useRef(searchParamsString);
  const lastSyncedSearchParamsRef = useRef<string | null>(null);

  const didSearchParamsChange =
    previousSearchParamsRef.current !== searchParamsString;
  const isInternalSearchParamsSync =
    lastSyncedSearchParamsRef.current === searchParamsString;

  const config = useMemo(
    () =>
      createTableQuerySearchParamsConfig({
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
      }),
    [
      filterParamPrefix,
      filtersParamName,
      pageParamName,
      pageSizeParamName,
      sortDirectionParamName,
      sortFieldParamName,
      sortsParamName,
      syncFiltersWithSearchParams,
      syncPaginationWithSearchParams,
      syncSortsWithSearchParams,
    ],
  );

  const resolvedState = useMemo(
    () =>
      resolveTableQuerySearchParamsState({
        searchParams,
        config,
        initialPage,
        initialPageSize,
        initialFilters,
        initialSorts,
        deserializeFilters,
      }),
    [
      config,
      deserializeFilters,
      initialFilters,
      initialPage,
      initialPageSize,
      initialSorts,
      searchParams,
    ],
  );

  const tableQuery = useTableQuery<TFilters, TSort>({
    ...options,
    initialFilters: resolvedState.initialFilters,
    initialSorts: resolvedState.initialSorts,
    initialPage: resolvedState.initialPage,
    initialPageSize: resolvedState.initialPageSize,
  });

  useEffect(() => {
    syncTableQueryStateFromSearchParams({
      didSearchParamsChange,
      isInternalSearchParamsSync,
      config,
      currentPage: tableQuery.page,
      currentPageSize: tableQuery.pageSize,
      currentFilters: tableQuery.filters,
      currentSorts: tableQuery.sorts,
      targetPage: resolvedState.targetPage,
      targetPageSize: resolvedState.targetPageSize,
      targetFilters: resolvedState.targetFilters,
      targetSorts: resolvedState.targetSorts,
      areFiltersEqual: tableQuery.areFiltersEqual,
      areSortsEqual: tableQuery.areSortsEqual,
      updateFilters: tableQuery.updateFilters,
      updateSorts: tableQuery.updateSorts,
      setPagination: tableQuery.setPagination,
    });
  }, [
    config,
    didSearchParamsChange,
    isInternalSearchParamsSync,
    resolvedState.targetFilters,
    resolvedState.targetPage,
    resolvedState.targetPageSize,
    resolvedState.targetSorts,
    tableQuery.areFiltersEqual,
    tableQuery.areSortsEqual,
    tableQuery.filters,
    tableQuery.page,
    tableQuery.pageSize,
    tableQuery.setPagination,
    tableQuery.sorts,
    tableQuery.updateFilters,
    tableQuery.updateSorts,
  ]);

  useEffect(() => {
    const nextSearchParams = buildNextTableQuerySearchParams({
      didSearchParamsChange,
      isInternalSearchParamsSync,
      searchParams,
      config,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
      filters: (tableQuery.query.filters ?? {}) as TFilters,
      sorts: tableQuery.query.sorts,
    });

    if (!nextSearchParams) {
      return;
    }

    lastSyncedSearchParamsRef.current = nextSearchParams.toString();
    setSearchParams(nextSearchParams, { replace: true });
  }, [
    config,
    didSearchParamsChange,
    isInternalSearchParamsSync,
    searchParams,
    setSearchParams,
    tableQuery.page,
    tableQuery.pageSize,
    tableQuery.query.filters,
    tableQuery.query.sorts,
  ]);

  useEffect(() => {
    if (isInternalSearchParamsSync) {
      lastSyncedSearchParamsRef.current = null;
    }

    previousSearchParamsRef.current = searchParamsString;
  }, [isInternalSearchParamsSync, searchParamsString]);

  return tableQuery;
}
