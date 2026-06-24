import { useMemo, useState } from "react";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type ItemOutboundDomain } from "@/entities/item";
import {
  type Sort,
  type SortConfig,
  SORT_OPTION_TYPES,
  SORT_DIRECTION,
} from "@/types";

export type ItemOutboundFilters = {
  outboundNoteTitle?: string;
};

export type ItemOutboundSortField =
  | "outboundNoteTitle"
  | "exportQuantity"
  | "createdAt";

export const ITEM_OUTBOUND_SORT_CONFIG: SortConfig<ItemOutboundSortField>[] = [
  {
    field: "outboundNoteTitle",
    label: "Đơn xuất kho",
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "exportQuantity",
    label: "Số lượng xuất",
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "createdAt",
    label: "Ngày tạo",
    optionType: SORT_OPTION_TYPES.time,
  },
];

type UseItemOutboundListParams = {
  itemOutbounds: ItemOutboundDomain[];
  pageSize?: number;
};

export function useItemOutboundList({
  itemOutbounds,
  pageSize = DEFAULT_PAGE_SIZE,
}: UseItemOutboundListParams) {
  const [filters, setFilters] = useState<ItemOutboundFilters>({});
  const [sorts, setSorts] = useState<Sort<ItemOutboundSortField>[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);

  function handleFilterChange(newFilters: ItemOutboundFilters) {
    setFilters(newFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleSortApply(next: Sort<ItemOutboundSortField>[]) {
    setSorts(next);
    setPage(DEFAULT_PAGE);
  }

  const filtered = useMemo(() => {
    return itemOutbounds.filter((outbound) => {
      if (
        filters.outboundNoteTitle &&
        !outbound.outboundNote.outboundNoteTitle
          .toLowerCase()
          .includes(filters.outboundNoteTitle.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [itemOutbounds, filters]);

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;
    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        let aVal: string | number;
        let bVal: string | number;
        if (sort.field === "outboundNoteTitle") {
          aVal = a.outboundNote.outboundNoteTitle;
          bVal = b.outboundNote.outboundNoteTitle;
        } else if (sort.field === "exportQuantity") {
          aVal = a.exportQuantity;
          bVal = b.exportQuantity;
        } else {
          aVal = a.createdAt;
          bVal = b.createdAt;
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
