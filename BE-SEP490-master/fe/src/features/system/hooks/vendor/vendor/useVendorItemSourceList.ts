import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type VendorItemSourceDomain } from "@/entities/vendor";
import {
  type Sort,
  type SortConfig,
  SORT_DIRECTION,
  SORT_OPTION_TYPES,
} from "@/types";

export type VendorItemSourceFilters = {
  itemCode?: string;
  itemName?: string;
};

export type VendorItemSourceSortField = "itemName" | "price" | "deliveryDate";

export const VENDOR_ITEM_SOURCE_SORT_CONFIG: SortConfig<VendorItemSourceSortField>[] =
  [
    {
      field: "itemName",
      label: "Tên hàng",
      optionType: SORT_OPTION_TYPES.text,
    },
    {
      field: "price",
      label: "Giá nhập",
      optionType: SORT_OPTION_TYPES.number,
    },
    {
      field: "deliveryDate",
      label: "Ngày giao hàng",
      optionType: SORT_OPTION_TYPES.time,
    },
  ];

type UseVendorItemSourceListParams = {
  itemSources: VendorItemSourceDomain[];
  pageSize?: number;
};

export function useVendorItemSourceList({
  itemSources,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseVendorItemSourceListParams) {
  const [filters, setFilters] = useState<VendorItemSourceFilters>({});
  const [sorts, setSorts] = useState<Sort<VendorItemSourceSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: VendorItemSourceFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<VendorItemSourceSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  const filtered = useMemo(() => {
    return itemSources.filter((source) => {
      if (
        filters.itemCode &&
        !source.itemCode.toLowerCase().includes(filters.itemCode.toLowerCase())
      ) {
        return false;
      }

      if (
        filters.itemName &&
        !source.itemName.toLowerCase().includes(filters.itemName.toLowerCase())
      ) {
        return false;
      }

      return true;
    });
  }, [itemSources, filters]);

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;

    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        let aVal: string | number;
        let bVal: string | number;

        if (sort.field === "itemName") {
          aVal = a.itemName;
          bVal = b.itemName;
        } else if (sort.field === "price") {
          aVal = a.price;
          bVal = b.price;
        } else {
          aVal = a.deliveryDate;
          bVal = b.deliveryDate;
        }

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
