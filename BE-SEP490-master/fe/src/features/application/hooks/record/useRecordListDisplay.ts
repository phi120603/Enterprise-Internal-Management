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
  type RecordFilters,
  type RecordTableDomain,
  mapRecordTableDomainToUi,
  RECORD_TYPE_DOMAIN_TO_UI,
} from "@/features/application/entities/record";
import { APPLICATION_STATUS_DOMAIN_TO_UI } from "@/features/application/entities/application";

export function useRecordListDisplay(
  data: RecordTableDomain[],
  tableQuery: {
    filters: RecordFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ReturnType<typeof mapRecordTableDomainToUi>> {
  // Map to UI types
  const recordsUi = useMemo(
    () => (data ?? []).map(mapRecordTableDomainToUi),
    [data],
  );

  // Compose filter predicates from individual filter values
  // Each filter type (title, creatorName, vendorName, createdAt) is handled separately
  const filterFn = useMemo(() => {
    // TEXT FILTERS: String matching for title, creator, and vendor
    const titleFilter = makeStringFilterFn(
      (r: ReturnType<typeof mapRecordTableDomainToUi>) => r.title,
      tableQuery.filters.title,
    );
    const creatorFilter = makeStringFilterFn(
      (r: ReturnType<typeof mapRecordTableDomainToUi>) => r.creatorName,
      tableQuery.filters.creatorName,
    );
    const vendorFilter = makeStringFilterFn(
      (r: ReturnType<typeof mapRecordTableDomainToUi>) => r.vendor.name,
      tableQuery.filters.vendorName,
    );
    const canReviewFilter = tableQuery.filters.canReview;
    const approvalStepFilter = tableQuery.filters.approvalStep;
    const typeFilter = tableQuery.filters.type;
    const statusFilter = tableQuery.filters.status;

    // DATE RANGE FILTER: Matches dates against createdAt range
    const createdAtFilter = tableQuery.filters.createdAt;

    if (
      !titleFilter &&
      !creatorFilter &&
      !vendorFilter &&
      canReviewFilter !== true &&
      approvalStepFilter == null &&
      !typeFilter &&
      !statusFilter &&
      !createdAtFilter
    ) {
      return undefined;
    }

    // Return combined filter function: all predicates must match (AND logic)
    return (r: (typeof recordsUi)[number]) =>
      (!titleFilter || titleFilter(r)) &&
      (!creatorFilter || creatorFilter(r)) &&
      (!vendorFilter || vendorFilter(r)) &&
      (canReviewFilter !== true || r.application.canUserApprove === true) &&
      (approvalStepFilter == null || r.approvalStep === approvalStepFilter) &&
      (!typeFilter || r.type === RECORD_TYPE_DOMAIN_TO_UI[typeFilter]) &&
      (!statusFilter ||
        r.status === APPLICATION_STATUS_DOMAIN_TO_UI[statusFilter]) &&
      matchesDateRangeFromVnString(r.applicationCreatedAt, createdAtFilter, {
        endOfDayForTo: true,
        allowTrailingText: true,
      });
  }, [
    tableQuery.filters.title,
    tableQuery.filters.creatorName,
    tableQuery.filters.vendorName,
    tableQuery.filters.canReview,
    tableQuery.filters.approvalStep,
    tableQuery.filters.type,
    tableQuery.filters.status,
    tableQuery.filters.createdAt,
    recordsUi,
  ]);

  // Apply filtering, sorting, and pagination in sequence using applyClientQuery
  // Returns displayData (filtered, sorted, paginated list) and displayTotal (total count after filtering)
  return useMemo(
    () =>
      applyClientQuery(recordsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      recordsUi,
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
