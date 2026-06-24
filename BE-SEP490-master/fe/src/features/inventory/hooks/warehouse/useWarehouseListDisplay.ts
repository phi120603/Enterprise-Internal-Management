import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  matchesDateRangeFromVnString,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type WarehouseFilters,
  type WarehouseTableDomain,
  type WarehouseTableUi,
  mapWarehouseTableDomainToUi,
} from "@/entities/warehouse";

export function useWarehouseListDisplay(
  data: WarehouseTableDomain[] | undefined,
  serverTotal: number | undefined,
  tableQuery: {
    filters: WarehouseFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<WarehouseTableUi> {
  const warehousesUi = useMemo(
    () => (data ?? []).map(mapWarehouseTableDomainToUi),
    [data],
  );

  const filterFn = useMemo(() => {
    const { name, createdAt } = tableQuery.filters;

    if (!name && !createdAt?.from && !createdAt?.to) {
      return undefined;
    }

    return (w: WarehouseTableUi) => {
      if (name && !w.name.toLowerCase().includes(name.toLowerCase())) {
        return false;
      }

      if (createdAt?.from || createdAt?.to) {
        // createdAt is stored as dd/MM/yyyy VN string
        if (
          !matchesDateRangeFromVnString(w.createdAt, createdAt, {
            endOfDayForTo: true,
          })
        ) {
          return false;
        }
      }

      return true;
    };
  }, [tableQuery.filters.name, tableQuery.filters.createdAt]);

  return useMemo(() => {
    // When server handles query, preserve server total for correct pagination display
    if (!clientSideQuery) {
      return {
        displayData: warehousesUi,
        displayTotal: serverTotal ?? warehousesUi.length,
      };
    }

    return applyClientQuery(warehousesUi, {
      enabled: true,
      capabilities,
      filterFn,
      sortConfig,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });
  }, [
    clientSideQuery,
    capabilities,
    warehousesUi,
    serverTotal,
    filterFn,
    sortConfig,
    tableQuery.sorts,
    tableQuery.page,
    tableQuery.pageSize,
  ]);
}
