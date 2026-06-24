import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import {
  type FabricCategorySketchUi,
  type FabricCategorySketchViewFilters,
  type FabricCategorySketchViewSortField,
} from "@/entities/sketch";
import { type Sort, SORT_DIRECTION } from "@/types";

type UseFabricCategorySketchViewSubListParams = {
  fabrics: FabricCategorySketchUi[];
  pageSize?: number;
};

export function useFabricCategorySketchViewSubList({
  fabrics,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseFabricCategorySketchViewSubListParams) {
  const [filters, setFilters] = useState<FabricCategorySketchViewFilters>({});
  const [sorts, setSorts] = useState<Sort<FabricCategorySketchViewSortField>[]>(
    [],
  );
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: FabricCategorySketchViewFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<FabricCategorySketchViewSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  const filtered = useMemo(
    () =>
      fabrics.filter((fabric) => {
        if (
          filters.name &&
          !fabric.name.toLowerCase().includes(filters.name.toLowerCase())
        ) {
          return false;
        }
        if (
          filters.code &&
          !fabric.code.toLowerCase().includes(filters.code.toLowerCase())
        ) {
          return false;
        }
        return true;
      }),
    [fabrics, filters],
  );

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;
    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        let aVal = "";
        let bVal = "";
        if (sort.field === "name") {
          aVal = a.name;
          bVal = b.name;
        } else if (sort.field === "code") {
          aVal = a.code;
          bVal = b.code;
        } else if (sort.field === "material") {
          aVal = a.material;
          bVal = b.material;
        }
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
