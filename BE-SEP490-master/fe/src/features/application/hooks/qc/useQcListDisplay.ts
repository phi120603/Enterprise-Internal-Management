import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type QcBaseFilters,
  type QcBaseTableDomain,
  mapQcBaseTableDomainToUi,
} from "@/features/application/entities/qc";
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

export function useQcListDisplay(
  data: QcBaseTableDomain[],
  tableQuery: {
    filters: QcBaseFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ReturnType<typeof mapQcBaseTableDomainToUi>> {
  // Apply all filters inline, then map to UI types, then apply client query for sort/paginate
  const filteredData = useMemo(() => {
    let list = data ?? [];
    const titleFilter = tableQuery.filters.title?.trim().toLowerCase();
    const creatorNameFilter = tableQuery.filters.creatorName?.trim();

    if (titleFilter) {
      list = list.filter((q) => q.title.toLowerCase().includes(titleFilter));
    }

    if (tableQuery.filters.createdAt) {
      list = list.filter((q) =>
        isWithinDateRange(q.createdAt, tableQuery.filters.createdAt),
      );
    }

    if (creatorNameFilter) {
      const creatorNameFilterLower = creatorNameFilter.toLowerCase();
      list = list.filter((q) =>
        q.createdBy.fullName.toLowerCase().includes(creatorNameFilterLower),
      );
    }

    if (tableQuery.filters.status) {
      list = list.filter(
        (q) => q.application.status === tableQuery.filters.status,
      );
    }

    if (tableQuery.filters.canReview) {
      list = list.filter((q) => q.application.canUserApprove === true);
    }

    if (tableQuery.filters.approvalStep != null) {
      list = list.filter(
        (q) =>
          getDisplayApprovalStepNo(q.application.approvals) ===
          tableQuery.filters.approvalStep,
      );
    }

    return list;
  }, [data, tableQuery.filters]);

  const mappedUi = useMemo(
    () => filteredData.map(mapQcBaseTableDomainToUi),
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
