import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type OutboundNoteBaseFilters,
  type OutboundNoteBaseTableDomain,
  mapOutboundNoteBaseTableDomainToUi,
} from "@/features/application/entities/outbound-note";
import { getDisplayApprovalStepNo } from "@/features/application/utils";

function isWithinDateRange(
  value: string,
  range?: { from?: Date; to?: Date },
): boolean {
  if (!range?.from && !range?.to) return true;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;
  const from = range.from
    ? new Date(
        range.from.getFullYear(),
        range.from.getMonth(),
        range.from.getDate(),
        0,
        0,
        0,
        0,
      )
    : undefined;
  const to = range.to
    ? new Date(
        range.to.getFullYear(),
        range.to.getMonth(),
        range.to.getDate(),
        23,
        59,
        59,
        999,
      )
    : undefined;
  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}

export function useOutboundNoteListDisplay(
  data: OutboundNoteBaseTableDomain[],
  tableQuery: {
    filters: OutboundNoteBaseFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ReturnType<typeof mapOutboundNoteBaseTableDomainToUi>> {
  // Apply all filters inline, then map to UI types, then apply client query for sort/paginate
  const filteredData = useMemo(() => {
    let list = data ?? [];
    const titleFilter = tableQuery.filters.title?.trim().toLowerCase();
    const creatorNameFilter = tableQuery.filters.creatorName?.trim();

    if (titleFilter) {
      list = list.filter((h) => h.title.toLowerCase().includes(titleFilter));
    }

    if (tableQuery.filters.itemCategory) {
      list = list.filter(
        (h) => h.itemCategory === tableQuery.filters.itemCategory,
      );
    }

    if (creatorNameFilter) {
      const lower = creatorNameFilter.toLowerCase();
      list = list.filter((h) =>
        h.createdBy.fullName.toLowerCase().includes(lower),
      );
    }

    if (tableQuery.filters.createdAt) {
      list = list.filter((h) =>
        isWithinDateRange(h.createdAt, tableQuery.filters.createdAt),
      );
    }

    if (tableQuery.filters.status) {
      list = list.filter(
        (h) => h.application.status === tableQuery.filters.status,
      );
    }

    if (tableQuery.filters.canReview) {
      list = list.filter((h) => h.application.canUserApprove === true);
    }

    if (tableQuery.filters.approvalStep != null) {
      list = list.filter(
        (h) =>
          getDisplayApprovalStepNo(h.application.approvals) ===
          tableQuery.filters.approvalStep,
      );
    }

    return list;
  }, [data, tableQuery.filters]);

  const mappedUi = useMemo(
    () => filteredData.map(mapOutboundNoteBaseTableDomainToUi),
    [filteredData],
  );

  return useMemo(
    () =>
      applyClientQuery(mappedUi, {
        enabled: clientSideQuery,
        capabilities,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      mappedUi,
      clientSideQuery,
      capabilities,
      sortConfig,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
}
