import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type SketchTableUi } from "@/entities/sketch";
import { type SketchFilters, type SketchSortField } from "@/entities/sketch";
import { type Sort, SORT_DIRECTION } from "@/types";
import { type DateRange } from "react-day-picker";

type UseSketchSubListParams = {
  sketches: SketchTableUi[];
  pageSize?: number;
};

export function useSketchSubList({
  sketches,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseSketchSubListParams) {
  const [filters, setFilters] = useState<SketchFilters>({});
  const [sorts, setSorts] = useState<Sort<SketchSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: SketchFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<SketchSortField>[]) {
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
      sketches.filter((sketch) => {
        if (
          filters.name &&
          !sketch.name.toLowerCase().includes(filters.name.toLowerCase())
        ) {
          return false;
        }
        if (
          filters.type &&
          !sketch.type.toLowerCase().includes(filters.type.toLowerCase())
        ) {
          return false;
        }
        if (filters.status && sketch.status !== filters.status) {
          return false;
        }
        if (
          filters.versionNo !== undefined &&
          sketch.versionNo !== filters.versionNo
        ) {
          return false;
        }
        if (
          filters.createBy &&
          !sketch.createBy.fullName
            .toLowerCase()
            .includes(filters.createBy.toLowerCase())
        ) {
          return false;
        }
        if (!matchesDateRange(sketch.updateAt, filters.updateAt)) {
          return false;
        }
        return true;
      }),
    [sketches, filters],
  );

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;

    function getComparableValue(
      sketch: SketchTableUi,
      field: SketchSortField,
    ): string | number {
      if (field === "name") return sketch.name;
      if (field === "type") return sketch.type;
      if (field === "status") return sketch.status;
      if (field === "versionNo") return sketch.versionNo;
      if (field === "createByName") return sketch.createByName;
      if (field === "updateAt")
        return parseVnDate(sketch.updateAt)?.getTime() ?? 0;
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
