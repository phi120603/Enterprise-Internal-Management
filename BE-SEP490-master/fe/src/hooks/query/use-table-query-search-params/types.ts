import { type Sort, type TableFilters } from "@/types";
import { type UseTableQueryOptions } from "../useTableQuery";

export type UseTableQuerySearchParamsOptions<
  TFilters extends TableFilters,
  TSort extends string = string,
> = UseTableQueryOptions<TFilters, TSort> & {
  syncPaginationWithSearchParams?: boolean;
  syncFiltersWithSearchParams?: boolean;
  syncSortsWithSearchParams?: boolean;
  pageParamName?: string;
  pageSizeParamName?: string;
  filterParamPrefix?: string;
  sortFieldParamName?: string;
  sortDirectionParamName?: string;
  filtersParamName?: string;
  sortsParamName?: string;
  deserializeFilters?: (raw: TFilters) => TFilters;
};

export type TableQuerySearchParamsConfig = {
  syncPaginationWithSearchParams: boolean;
  syncFiltersWithSearchParams: boolean;
  syncSortsWithSearchParams: boolean;
  pageParamName: string;
  pageSizeParamName: string;
  filterParamPrefix: string;
  sortFieldParamName: string;
  sortDirectionParamName: string;
  filtersParamName: string;
  sortsParamName: string;
};

export type ResolvedTableQuerySearchParamsState<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  initialPage?: number;
  initialPageSize?: number;
  initialFilters: TFilters;
  initialSorts?: Sort<TSort>[];
  targetPage: number;
  targetPageSize: number;
  targetFilters: TFilters;
  targetSorts: Sort<TSort>[];
};

export type ResolveTableQuerySearchParamsStateArgs<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  searchParams: URLSearchParams;
  config: TableQuerySearchParamsConfig;
  initialPage?: number;
  initialPageSize?: number;
  initialFilters: TFilters;
  initialSorts?: Sort<TSort>[];
  deserializeFilters?: (raw: TFilters) => TFilters;
};

export type SyncTableQueryStateFromSearchParamsArgs<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  didSearchParamsChange: boolean;
  isInternalSearchParamsSync: boolean;
  config: TableQuerySearchParamsConfig;
  currentPage?: number;
  currentPageSize?: number;
  currentFilters: TFilters;
  currentSorts: Sort<TSort>[];
  targetPage: number;
  targetPageSize: number;
  targetFilters: TFilters;
  targetSorts: Sort<TSort>[];
  areFiltersEqual: (left: TFilters, right: TFilters) => boolean;
  areSortsEqual: (left: Sort<TSort>[], right: Sort<TSort>[]) => boolean;
  updateFilters: (next: TFilters, options?: { resetPage?: boolean }) => void;
  updateSorts: (next: Sort<TSort>[], options?: { resetPage?: boolean }) => void;
  setPagination: (newPage: number, newPageSize?: number) => void;
};

export type BuildNextTableQuerySearchParamsArgs<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  didSearchParamsChange: boolean;
  isInternalSearchParamsSync: boolean;
  searchParams: URLSearchParams;
  config: TableQuerySearchParamsConfig;
  page?: number;
  pageSize?: number;
  filters: TFilters;
  sorts?: Sort<TSort>[];
};
