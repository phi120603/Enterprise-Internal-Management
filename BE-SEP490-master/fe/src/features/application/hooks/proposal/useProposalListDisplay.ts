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
  type ProposalFilters,
  type ProposalTableDomain,
  mapProposalTableDomainToUi,
} from "@/features/application/entities/proposal";
import { APPLICATION_STATUS_DOMAIN_TO_UI } from "@/features/application/entities/application";

export function useProposalListDisplay(
  data: ProposalTableDomain[],
  tableQuery: {
    filters: ProposalFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ReturnType<typeof mapProposalTableDomainToUi>> {
  // Map to UI types
  const proposalsUi = useMemo(
    () => (data ?? []).map(mapProposalTableDomainToUi),
    [data],
  );

  // Compose filter predicates from individual filter values
  // Each filter type (name, creatorName, createdAt) is handled separately
  const filterFn = useMemo(() => {
    // TEXT FILTERS: String matching for title and creator name
    const nameFilter = makeStringFilterFn(
      (p: ReturnType<typeof mapProposalTableDomainToUi>) => p.title,
      tableQuery.filters.name,
    );
    const creatorFilter = makeStringFilterFn(
      (p: ReturnType<typeof mapProposalTableDomainToUi>) => p.fullName,
      tableQuery.filters.creatorName,
    );
    const canReviewFilter = tableQuery.filters.canReview;
    const approvalStepFilter = tableQuery.filters.approvalStep;
    const typeFilter = tableQuery.filters.type;
    const statusFilter = tableQuery.filters.status;

    // DATE RANGE FILTER: Matches dates against createdAt range
    const createdAtFilter = tableQuery.filters.createdAt;

    if (
      !nameFilter &&
      !creatorFilter &&
      canReviewFilter !== true &&
      approvalStepFilter == null &&
      !typeFilter &&
      !statusFilter &&
      !createdAtFilter
    ) {
      return undefined;
    }

    // Return combined filter function: all predicates must match (AND logic)
    return (p: (typeof proposalsUi)[number]) =>
      (!nameFilter || nameFilter(p)) &&
      (!creatorFilter || creatorFilter(p)) &&
      (canReviewFilter !== true || p.application.canUserApprove === true) &&
      (approvalStepFilter == null || p.approvalStep === approvalStepFilter) &&
      (!typeFilter || p.type === typeFilter) &&
      (!statusFilter ||
        p.application.status ===
          APPLICATION_STATUS_DOMAIN_TO_UI[statusFilter]) &&
      matchesDateRangeFromVnString(p.createdAt, createdAtFilter, {
        endOfDayForTo: true,
      });
  }, [
    tableQuery.filters.name,
    tableQuery.filters.creatorName,
    tableQuery.filters.canReview,
    tableQuery.filters.approvalStep,
    tableQuery.filters.type,
    tableQuery.filters.status,
    tableQuery.filters.createdAt,
    proposalsUi,
  ]);

  // Apply filtering, sorting, and pagination in sequence using applyClientQuery
  // Returns displayData (filtered, sorted, paginated list) and displayTotal (total count after filtering)
  return useMemo(
    () =>
      applyClientQuery(proposalsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      proposalsUi,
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
