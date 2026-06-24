import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromVnString,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import { type SketchTableUi, type SketchFilters } from "@/entities/sketch";

export function useSketchListDisplay(
  data: SketchTableUi[],
  tableQuery: {
    filters: SketchFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<SketchTableUi> {
  // Compose filter predicates from individual filter values
  // Each filter type (name, type, status, versionNo, createBy, updateAt) is handled separately
  const filterFn = useMemo(() => {
    // TEXT FILTERS: String matching for name and type
    const nameFilter = makeStringFilterFn(
      (sketch: SketchTableUi) => sketch.name,
      tableQuery.filters.name,
    );
    const typeFilter = makeStringFilterFn(
      (sketch: SketchTableUi) => sketch.type,
      tableQuery.filters.type,
    );

    // EXACT MATCH FILTERS: Direct equality for status and versionNo
    const statusFilter = tableQuery.filters.status;
    const versionNoFilter = tableQuery.filters.versionNo;

    // TEXT FILTERS: String matching for creator name
    const createByFilter = makeStringFilterFn(
      (sketch: SketchTableUi) => sketch.createBy.fullName,
      tableQuery.filters.createBy,
    );

    // DATE RANGE FILTER: Matches dates against updateAt range
    const updateAtFilter = tableQuery.filters.updateAt;

    if (
      !nameFilter &&
      !typeFilter &&
      !statusFilter &&
      versionNoFilter === undefined &&
      !createByFilter &&
      !updateAtFilter
    ) {
      return undefined;
    }

    // Return combined filter function: all predicates must match (AND logic)
    return (sketch: SketchTableUi) => {
      return (
        (!nameFilter || nameFilter(sketch)) &&
        (!typeFilter || typeFilter(sketch)) &&
        (!statusFilter || sketch.status === statusFilter) &&
        (versionNoFilter === undefined ||
          sketch.versionNo === versionNoFilter) &&
        (!createByFilter || createByFilter(sketch)) &&
        matchesDateRangeFromVnString(sketch.updateAt, updateAtFilter)
      );
    };
  }, [
    tableQuery.filters.name,
    tableQuery.filters.type,
    tableQuery.filters.status,
    tableQuery.filters.versionNo,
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
