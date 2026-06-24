import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type ItemVendorSourceDomain } from "@/entities/item";
import {
  type Sort,
  type SortConfig,
  SORT_OPTION_TYPES,
  SORT_DIRECTION,
} from "@/types";

export type ItemVendorSourceFilters = {
  vendorName?: string;
  vendorType?: string;
};

export type ItemVendorSourceSortField = "vendorName" | "price" | "deliveryDate";

export const ITEM_VENDOR_SOURCE_SORT_CONFIG: SortConfig<ItemVendorSourceSortField>[] =
  [
    {
      field: "vendorName",
      label: "Nhà cung cấp",
      optionType: SORT_OPTION_TYPES.text,
    },
    { field: "price", label: "Giá nhập", optionType: SORT_OPTION_TYPES.number },
    {
      field: "deliveryDate",
      label: "Ngày giao hàng",
      optionType: SORT_OPTION_TYPES.time,
    },
  ];

type UseItemVendorSourceListParams = {
  vendorSources: ItemVendorSourceDomain[];
  pageSize?: number;
};

export function useItemVendorSourceList({
  vendorSources,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseItemVendorSourceListParams) {
  const [filters, setFilters] = useState<ItemVendorSourceFilters>({});
  const [sorts, setSorts] = useState<Sort<ItemVendorSourceSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: ItemVendorSourceFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<ItemVendorSourceSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  const filtered = useMemo(() => {
    return vendorSources.filter((source) => {
      if (
        filters.vendorName &&
        !source.vendor.vendorName
          .toLowerCase()
          .includes(filters.vendorName.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.vendorType &&
        source.vendor.vendorType !== filters.vendorType
      ) {
        return false;
      }
      return true;
    });
  }, [vendorSources, filters]);

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;
    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        let aVal: string | number;
        let bVal: string | number;
        if (sort.field === "vendorName") {
          aVal = a.vendor.vendorName;
          bVal = b.vendor.vendorName;
        } else if (sort.field === "price") {
          aVal = a.price;
          bVal = b.price;
        } else {
          aVal = a.deliveryDate;
          bVal = b.deliveryDate;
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
