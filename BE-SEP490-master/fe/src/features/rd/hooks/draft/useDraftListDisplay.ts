import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromVnString,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import { type DraftTableUi, type DraftFilters } from "@/entities/draft";

export function useDraftListDisplay(
  data: DraftTableUi[],
  tableQuery: {
    filters: DraftFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<DraftTableUi> {
  // Compose filter predicates from individual filter values
  // Each filter type (name, version, status, createBy, updateAt) is handled separately
  const filterFn = useMemo(() => {
    // TEXT FILTERS: Use string matching for name and creator
    const nameFilter = makeStringFilterFn(
      (draft: DraftTableUi) => draft.name,
      tableQuery.filters.name,
    );

    // EXACT MATCH FILTERS: Direct equality for version and status
    const versionFilter = tableQuery.filters.version;
    const statusFilter = tableQuery.filters.status;

    // TEXT FILTERS: String matching for creator name
    const createByFilter = makeStringFilterFn(
      (draft: DraftTableUi) => draft.createBy.fullName,
      tableQuery.filters.createBy,
    );

    // DATE RANGE FILTER: Matches dates against updateAt range
    const updateAtFilter = tableQuery.filters.updateAt;

    if (
      !nameFilter &&
      !createByFilter &&
      versionFilter === undefined &&
      !statusFilter &&
      !updateAtFilter
    ) {
      return undefined;
    }

    // Return combined filter function: all predicates must match (AND logic)
    return (draft: DraftTableUi) => {
      return (
        (!nameFilter || nameFilter(draft)) &&
        (versionFilter === undefined || draft.version === versionFilter) &&
        (!statusFilter || draft.status === statusFilter) &&
        (!createByFilter || createByFilter(draft)) &&
        matchesDateRangeFromVnString(draft.updateAt, updateAtFilter)
      );
    };
  }, [
    tableQuery.filters.name,
    tableQuery.filters.version,
    tableQuery.filters.status,
    tableQuery.filters.createBy,
    tableQuery.filters.updateAt,
  ]);

  // Apply filtering, sorting, and pagination in sequence using applyClientQuery
  // Returns displayData (filtered, sorted, paginated list) and displayTotal (total count after filtering)
  return useMemo(
    () =>
      applyClientQuery(data, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      data,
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
