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
  type ItemFilters,
  type ItemTableDomain,
  type ItemTableUi,
  ITEM_CATEGORY_UI,
  ITEM_STATUS_UI,
  mapItemTableDomainToUi,
} from "@/entities/item";

export function useItemListDisplay(
  data: ItemTableDomain[] | undefined,
  serverTotal: number | undefined,
  tableQuery: {
    filters: ItemFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ItemTableUi> {
  const itemsUi = useMemo(
    () => (data ?? []).map(mapItemTableDomainToUi),
    [data],
  );

  // TEXT FILTERS
  const filterFn = useMemo(() => {
    const codeFilter = makeStringFilterFn(
      (item: ItemTableUi) => item.code,
      tableQuery.filters.code,
    );
    const nameFilter = makeStringFilterFn(
      (item: ItemTableUi) => item.name,
      tableQuery.filters.name,
    );
    const skuCodeFilter = makeStringFilterFn(
      (item: ItemTableUi) => item.skuCode,
      tableQuery.filters.skuCode,
    );
    const warehouseNameFilter = makeStringFilterFn(
      (item: ItemTableUi) => item.warehouseName,
      tableQuery.filters.warehouseName,
    );

    // RANGE FILTERS
    const quantityFilter = tableQuery.filters.quantity;
    const sampleQuantityFilter = tableQuery.filters.sampleQuantity;
    const weightedAverageFilter = tableQuery.filters.weightedAverage;

    // EXACT MATCH FILTERS
    const itemCategoryFilter = tableQuery.filters.itemCategory;
    const itemStatusFilter = tableQuery.filters.itemStatus;

    // DATE RANGE FILTER
    const lastUpdatedFilter = tableQuery.filters.lastUpdated;

    if (
      !codeFilter &&
      !nameFilter &&
      !skuCodeFilter &&
      !warehouseNameFilter &&
      !quantityFilter &&
      !sampleQuantityFilter &&
      !weightedAverageFilter &&
      !itemCategoryFilter &&
      !itemStatusFilter &&
      !lastUpdatedFilter
    ) {
      return undefined;
    }

    return (item: ItemTableUi) =>
      (!codeFilter || codeFilter(item)) &&
      (!nameFilter || nameFilter(item)) &&
      (!skuCodeFilter || skuCodeFilter(item)) &&
      (!warehouseNameFilter || warehouseNameFilter(item)) &&
      (!quantityFilter ||
        ((quantityFilter.min === undefined ||
          item.quantity >= quantityFilter.min) &&
          (quantityFilter.max === undefined ||
            item.quantity <= quantityFilter.max))) &&
      (!sampleQuantityFilter ||
        ((sampleQuantityFilter.min === undefined ||
          item.sampleQuantity >= sampleQuantityFilter.min) &&
          (sampleQuantityFilter.max === undefined ||
            item.sampleQuantity <= sampleQuantityFilter.max))) &&
      (!weightedAverageFilter ||
        ((weightedAverageFilter.min === undefined ||
          item.weightedAverageValue >= weightedAverageFilter.min) &&
          (weightedAverageFilter.max === undefined ||
            item.weightedAverageValue <= weightedAverageFilter.max))) &&
      (!itemCategoryFilter ||
        item.itemCategory === ITEM_CATEGORY_UI[itemCategoryFilter]) &&
      (!itemStatusFilter ||
        item.itemStatus === ITEM_STATUS_UI[itemStatusFilter]) &&
      matchesDateRangeFromVnString(item.lastUpdated, lastUpdatedFilter);
  }, [
    tableQuery.filters.code,
    tableQuery.filters.name,
    tableQuery.filters.skuCode,
    tableQuery.filters.warehouseName,
    tableQuery.filters.quantity,
    tableQuery.filters.sampleQuantity,
    tableQuery.filters.weightedAverage,
    tableQuery.filters.itemCategory,
    tableQuery.filters.itemStatus,
    tableQuery.filters.lastUpdated,
  ]);

  return useMemo(() => {
    // When server handles query, preserve server total for correct pagination display
    if (!clientSideQuery) {
      return {
        displayData: itemsUi,
        displayTotal: serverTotal ?? itemsUi.length,
      };
    }

    return applyClientQuery(itemsUi, {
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
    itemsUi,
    serverTotal,
    filterFn,
    sortConfig,
    tableQuery.sorts,
    tableQuery.page,
    tableQuery.pageSize,
  ]);
}
