import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type DraftTableUi } from "@/entities/draft";
import { type DraftFilters, type DraftSortField } from "@/entities/draft";
import { type Sort, SORT_DIRECTION } from "@/types";
import { type DateRange } from "react-day-picker";

type UseDraftSubListParams = {
  drafts: DraftTableUi[];
  pageSize?: number;
};

export function useDraftSubList({
  drafts,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseDraftSubListParams) {
  const [filters, setFilters] = useState<DraftFilters>({});
  const [sorts, setSorts] = useState<Sort<DraftSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: DraftFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<DraftSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  function parseVnDate(value: string): Date | undefined {
    const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

    if (!match) {
      return undefined;
    }

    const [, day, month, year] = match;
    const parsed = new Date(Number(year), Number(month) - 1, Number(day));

    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }

  function matchesDateRange(value: string, range?: DateRange) {
    if (!range?.from && !range?.to) {
      return true;
    }

    const currentDate = parseVnDate(value);

    if (!currentDate) {
      return false;
    }

    if (range.from && currentDate < range.from) {
      return false;
    }

    if (range.to && currentDate > range.to) {
      return false;
    }

    return true;
  }

  const filtered = useMemo(
    () =>
      drafts.filter((draft) => {
        if (
          filters.name &&
          !draft.name.toLowerCase().includes(filters.name.toLowerCase())
        ) {
          return false;
        }
        if (
          filters.version !== undefined &&
          draft.version !== filters.version
        ) {
          return false;
        }
        if (filters.status && draft.status !== filters.status) {
          return false;
        }
        if (
          filters.createBy &&
          !draft.createBy.fullName
            .toLowerCase()
            .includes(filters.createBy.toLowerCase())
        ) {
          return false;
        }
        if (!matchesDateRange(draft.updateAt, filters.updateAt)) {
          return false;
        }
        return true;
      }),
    [drafts, filters],
  );

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;

    function getComparableValue(
      draft: DraftTableUi,
      field: DraftSortField,
    ): string | number {
      if (field === "name") return draft.name;
      if (field === "version") return draft.version;
      if (field === "status") return draft.status;
      if (field === "createByName") return draft.createByName;
      if (field === "updateAt")
        return parseVnDate(draft.updateAt)?.getTime() ?? 0;
      return "";
    }

    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        const aVal = getComparableValue(a, sort.field);
        const bVal = getComparableValue(b, sort.field);

        if (aVal < bVal)
          return sort.direction === SORT_DIRECTION.ascending ? -1 : 1;
        if (aVal > bVal)
          return sort.direction === SORT_DIRECTION.ascending ? 1 : -1;
      }
      return 0;
    });
  }, [filtered, sorts]);

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const paginated = useMemo(
    () => sorted.slice((page - 1) * pageSize, page * pageSize),
    [sorted, page, pageSize],
  );

  return {
    data: paginated,
    allData: sorted,
    total,
    page,
    pageSize,
    totalPages,
    filters,
    sorts,
    handleFilterChange,
    handleSortApply,
    setPage,
  };
}
