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
  type CollectionTableUi,
  type CollectionFilters,
} from "@/entities/collection";

export function useCollectionListDisplay(
  data: CollectionTableUi[],
  tableQuery: {
    filters: CollectionFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<CollectionTableUi> {
  // Compose filter predicates from individual filter values
  // Each filter type (name, code, createBy, updateAt) is handled separately
  const filterFn = useMemo(() => {
    // TEXT FILTERS: String matching for name and code
    const nameFilter = makeStringFilterFn(
      (collection: CollectionTableUi) => collection.name,
      tableQuery.filters.name,
    );
    const codeFilter = makeStringFilterFn(
      (collection: CollectionTableUi) => collection.code,
      tableQuery.filters.code,
    );

    // TEXT FILTERS: String matching for creator name
    const createByFilter = makeStringFilterFn(
      (collection: CollectionTableUi) => collection.createBy.fullName,
      tableQuery.filters.createBy,
    );

    // DATE RANGE FILTER: Matches dates against updateAt range
    const updateAtFilter = tableQuery.filters.updateAt;

    if (!nameFilter && !codeFilter && !createByFilter && !updateAtFilter) {
      return undefined;
    }

    // Return combined filter function: all predicates must match (AND logic)
    return (collection: CollectionTableUi) => {
      return (
        (!nameFilter || nameFilter(collection)) &&
        (!codeFilter || codeFilter(collection)) &&
        (!createByFilter || createByFilter(collection)) &&
        matchesDateRangeFromVnString(collection.updateAt, updateAtFilter)
      );
    };
  }, [
    tableQuery.filters.name,
    tableQuery.filters.code,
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
