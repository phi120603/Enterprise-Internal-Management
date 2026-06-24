import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromVnString,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type SoftGrnFilters,
  type SoftGrnTableDomain,
  mapSoftGrnTableDomainToUi,
} from "@/features/application/entities/soft-grn";

export function useSoftGrnListDisplay(
  data: SoftGrnTableDomain[],
  tableQuery: {
    filters: SoftGrnFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ReturnType<typeof mapSoftGrnTableDomainToUi>> {
  const mappedUi = useMemo(
    () => (data ?? []).map(mapSoftGrnTableDomainToUi),
    [data],
  );

  const filterFn = useMemo(() => {
    const titleFilter = makeStringFilterFn(
      (s: ReturnType<typeof mapSoftGrnTableDomainToUi>) => s.title,
      tableQuery.filters.title,
    );
    const recordTitleFilter = makeStringFilterFn(
      (s: ReturnType<typeof mapSoftGrnTableDomainToUi>) => s.record.title,
      tableQuery.filters.recordTitle,
    );
    const creatorNameFilter = makeStringFilterFn(
      (s: ReturnType<typeof mapSoftGrnTableDomainToUi>) => s.createdBy.fullName,
      tableQuery.filters.creatorName,
    );
    const itemCategoryFilter = tableQuery.filters.itemCategory;
    const createdAtFilter = tableQuery.filters.createdAt;
    const canReviewFilter = tableQuery.filters.canReview;
    const approvalStepFilter = tableQuery.filters.approvalStep;
    const statusFilter = tableQuery.filters.status;

    if (
      !titleFilter &&
      !recordTitleFilter &&
      !creatorNameFilter &&
      itemCategoryFilter == null &&
      !createdAtFilter &&
      canReviewFilter !== true &&
      approvalStepFilter == null &&
      !statusFilter
    ) {
      return undefined;
    }

    return (s: (typeof mappedUi)[number]) =>
      (!titleFilter || titleFilter(s)) &&
      (!recordTitleFilter || recordTitleFilter(s)) &&
      (!creatorNameFilter || creatorNameFilter(s)) &&
      (itemCategoryFilter == null ||
        s.record.itemCategory === itemCategoryFilter) &&
      (!createdAtFilter ||
        matchesDateRangeFromVnString(s.createdAt, createdAtFilter, {
          endOfDayForTo: true,
        })) &&
      (canReviewFilter !== true || s.application.canUserApprove === true) &&
      (approvalStepFilter == null || s.approvalStep === approvalStepFilter) &&
      (!statusFilter || s.application.status === statusFilter);
  }, [
    mappedUi,
    tableQuery.filters.title,
    tableQuery.filters.recordTitle,
    tableQuery.filters.creatorName,
    tableQuery.filters.itemCategory,
    tableQuery.filters.createdAt,
    tableQuery.filters.canReview,
    tableQuery.filters.approvalStep,
    tableQuery.filters.status,
  ]);

  return useMemo(
    () =>
      applyClientQuery(mappedUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      mappedUi,
      clientSideQuery,
      capabilities,
      filterFn,
      sortConfig,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
}
