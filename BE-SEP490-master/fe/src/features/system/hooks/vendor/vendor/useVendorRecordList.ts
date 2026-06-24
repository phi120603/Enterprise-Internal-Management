import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type VendorRecordDomain } from "@/entities/vendor";
import {
  type Sort,
  type SortConfig,
  SORT_DIRECTION,
  SORT_OPTION_TYPES,
} from "@/types";

export type VendorRecordFilters = {
  recordTitle?: string;
};

export type VendorRecordSortField = "recordTitle" | "createdAt";

export const VENDOR_RECORD_SORT_CONFIG: SortConfig<VendorRecordSortField>[] = [
  {
    field: "recordTitle",
    label: "Tên hồ sơ",
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: "Ngày tạo",
    optionType: SORT_OPTION_TYPES.time,
  },
];

type UseVendorRecordListParams = {
  records: VendorRecordDomain[];
  pageSize?: number;
};

export function useVendorRecordList({
  records,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseVendorRecordListParams) {
  const [filters, setFilters] = useState<VendorRecordFilters>({});
  const [sorts, setSorts] = useState<Sort<VendorRecordSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: VendorRecordFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<VendorRecordSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  const filtered = useMemo(() => {
    return records.filter((record) => {
      if (
        filters.recordTitle &&
        !record.recordTitle
          .toLowerCase()
          .includes(filters.recordTitle.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [records, filters]);

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;

    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        const aVal = sort.field === "recordTitle" ? a.recordTitle : a.createdAt;
        const bVal = sort.field === "recordTitle" ? b.recordTitle : b.createdAt;

        if (aVal < bVal) {
          return sort.direction === SORT_DIRECTION.ascending ? -1 : 1;
        }

        if (aVal > bVal) {
          return sort.direction === SORT_DIRECTION.ascending ? 1 : -1;
        }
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
