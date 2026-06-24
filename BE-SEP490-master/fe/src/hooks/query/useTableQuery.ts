import { useState, useMemo, useRef } from "react";
import { useDebounce } from "@/hooks/core";
import {
  DEFAULT_DEBOUNCE_MS,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
} from "@/data/constants/pagination";
import { type Sort } from "@/types";
import { type TableFilters } from "@/types";

export type TableQuery<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  page?: number;
  pageSize?: number;
  filters?: TFilters;
  sorts?: Sort<TSort>[];
};

export type UseTableQueryOptions<
  TFilters extends TableFilters,
  TSort extends string = string,
> = {
  initialFilters: TFilters;
  initialPage?: number;
  initialPageSize?: number;
  initialSorts?: Sort<TSort>[];
  debounceMs?: number;
  useDebounceFilters?: boolean;
  useDebounceSorts?: boolean;
};

type UpdateTableQueryOptions = {
  resetPage?: boolean;
};

export function useTableQuery<
  TFilters extends TableFilters,
  TSort extends string = string,
>({
  initialFilters,
  initialPage = DEFAULT_PAGE,
  initialPageSize = DEFAULT_PAGE_SIZE,
  initialSorts,
  debounceMs = DEFAULT_DEBOUNCE_MS,
  useDebounceFilters = false,
  useDebounceSorts = false,
}: UseTableQueryOptions<TFilters, TSort>) {
  const [filters, setFilters] = useState<TFilters>(initialFilters);
  const [page, setPage] = useState<number>(initialPage);
  const [pageSize, setPageSize] = useState<number>(initialPageSize);
  const [sorts, setSorts] = useState<Sort<TSort>[]>(initialSorts ?? []);
  const initialFiltersRef = useRef(initialFilters);
  const initialSortsRef = useRef(initialSorts ?? []);

  const effectiveFilters = useDebounce(filters, debounceMs, useDebounceFilters);
  const effectiveSorts = useDebounce(sorts, debounceMs, useDebounceSorts);

  function areFiltersEqual(a: TFilters, b: TFilters): boolean {
    if (a === b) return true;

    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);

    if (aKeys.length !== bKeys.length) return false;

    for (const key of aKeys) {
      if (!Object.is(a[key], b[key])) {
        return false;
      }
    }

    return true;
  }

  function updateFilters(next: TFilters, options?: UpdateTableQueryOptions) {
    setFilters((prev) => {
      if (areFiltersEqual(prev, next)) {
        return prev;
      }

      if (options?.resetPage !== false) {
        setPage((prev) => (prev === 1 ? prev : 1));
      }

      return next;
    });
  }

  function resetFilters() {
    updateFilters(initialFiltersRef.current);
  }

  function areSortsEqual(a: Sort<TSort>[], b: Sort<TSort>[]): boolean {
    if (a === b) return true;
    if (a.length !== b.length) return false;

    for (let i = 0; i < a.length; i++) {
      if (a[i].field !== b[i].field || a[i].direction !== b[i].direction) {
        return false;
      }
    }

    return true;
  }

  function updateSorts(next: Sort<TSort>[], options?: UpdateTableQueryOptions) {
    setSorts((prev) => {
      if (areSortsEqual(prev, next)) {
        return prev;
      }

      if (options?.resetPage !== false) {
        setPage((prev) => (prev === 1 ? prev : 1));
      }

      return next;
    });
  }

  function resetSorts() {
    updateSorts(initialSortsRef.current);
  }

  function setPagination(newPage: number, newPageSize?: number) {
    setPage(newPage);
    if (newPageSize !== undefined) {
      setPageSize(newPageSize);
    }
  }

  function nextPage() {
    setPage((prev) => prev + 1);
  }

  function prevPage() {
    setPage((prev) => Math.max(prev - 1, 1));
  }

  const query: TableQuery<TFilters, TSort> = useMemo(
    () => ({
      filters: effectiveFilters,
      page,
      pageSize,
      sorts: effectiveSorts,
    }),
    [effectiveFilters, page, pageSize, effectiveSorts],
  );

  return {
    filters,
    sorts,
    page,
    pageSize,

    query,

    areFiltersEqual,
    updateFilters,
    resetFilters,

    areSortsEqual,
    updateSorts,
    resetSorts,

    setPagination,

    nextPage,
    prevPage,
  };
}
