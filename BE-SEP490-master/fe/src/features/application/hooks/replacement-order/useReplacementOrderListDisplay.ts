import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type ReplacementOrderBaseFilters,
  type ReplacementOrderBaseTableDomain,
  mapReplacementOrderBaseTableDomainToUi,
} from "@/features/application/entities/replacement-order";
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

export function useReplacementOrderListDisplay(
  data: ReplacementOrderBaseTableDomain[],
  tableQuery: {
    filters: ReplacementOrderBaseFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<
  ReturnType<typeof mapReplacementOrderBaseTableDomainToUi>
> {
  // Apply all filters inline, then map to UI types, then apply client query for sort/paginate
  const filteredData = useMemo(() => {
    let list = data ?? [];
    const titleFilter = tableQuery.filters.title?.trim().toLowerCase();
    const creatorNameFilter = tableQuery.filters.creatorName?.trim();

    if (titleFilter) {
      list = list.filter((r) => r.title.toLowerCase().includes(titleFilter));
    }

    if (tableQuery.filters.createdAt) {
      list = list.filter((r) =>
        isWithinDateRange(r.createdAt, tableQuery.filters.createdAt),
      );
    }

    if (creatorNameFilter) {
      const creatorNameFilterLower = creatorNameFilter.toLowerCase();
      list = list.filter((r) =>
        r.createdBy.fullName.toLowerCase().includes(creatorNameFilterLower),
      );
    }

    if (tableQuery.filters.status) {
      list = list.filter(
        (r) => r.application.status === tableQuery.filters.status,
      );
    }

    if (tableQuery.filters.canReview) {
      list = list.filter((r) => r.application.canUserApprove === true);
    }

    if (tableQuery.filters.approvalStep != null) {
      list = list.filter(
        (r) =>
          getDisplayApprovalStepNo(r.application.approvals) ===
          tableQuery.filters.approvalStep,
      );
    }

    return list;
  }, [data, tableQuery.filters]);

  const mappedUi = useMemo(
    () => filteredData.map(mapReplacementOrderBaseTableDomainToUi),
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
