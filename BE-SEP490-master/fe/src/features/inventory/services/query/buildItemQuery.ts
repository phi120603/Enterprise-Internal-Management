import { type ItemFilters } from "@/entities/item";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type ItemQuery = {
  page?: number;
  pageSize?: number;
  code?: string;
  name?: string;
  skuCode?: string;
  warehouseName?: string;
  quantityMin?: number;
  quantityMax?: number;
  sampleQuantityMin?: number;
  sampleQuantityMax?: number;
  weightedAverageMin?: number;
  weightedAverageMax?: number;
  warehouseId?: string;
  itemCategory?: string;
  itemStatus?: string;
  lastUpdatedFrom?: string;
  lastUpdatedTo?: string;
  includeHidden?: boolean;
  sortField?: string;
  sortDirection?: string;
};

export function buildItemQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<ItemFilters>): ItemQuery {
  const params: ItemQuery = {};

  if (page !== undefined) {
    params.page = page;
  }

  if (pageSize !== undefined) {
    params.pageSize = pageSize;
  }

  const firstSort = sorts?.[0];

  if (firstSort?.field) {
    if (firstSort.field === "weightedAverageValue") {
      params.sortField = "weightedAverage";
    } else {
      params.sortField = String(firstSort.field);
    }
  }

  if (firstSort?.direction) {
    params.sortDirection = firstSort.direction;
  }

  if (filters?.code) {
    params.code = filters.code;
  }

  if (filters?.name) {
    params.name = filters.name;
  }

  if (filters?.skuCode) {
    params.skuCode = filters.skuCode;
  }

  if (filters?.warehouseName) {
    params.warehouseName = filters.warehouseName;
  }

  if (filters?.quantity?.min !== undefined) {
    params.quantityMin = filters.quantity.min;
  }

  if (filters?.quantity?.max !== undefined) {
    params.quantityMax = filters.quantity.max;
  }

  if (filters?.sampleQuantity?.min !== undefined) {
    params.sampleQuantityMin = filters.sampleQuantity.min;
  }

  if (filters?.sampleQuantity?.max !== undefined) {
    params.sampleQuantityMax = filters.sampleQuantity.max;
  }

  if (filters?.weightedAverage?.min !== undefined) {
    params.weightedAverageMin = filters.weightedAverage.min;
  }

  if (filters?.weightedAverage?.max !== undefined) {
    params.weightedAverageMax = filters.weightedAverage.max;
  }

  if (filters?.warehouseId) {
    params.warehouseId = filters.warehouseId;
  }

  if (filters?.itemCategory) {
    params.itemCategory = filters.itemCategory;
  }

  if (filters?.itemStatus) {
    params.itemStatus = filters.itemStatus;
  }

  if (filters?.lastUpdated?.from) {
    params.lastUpdatedFrom = filters.lastUpdated.from.toISOString();
  }

  if (filters?.lastUpdated?.to) {
    params.lastUpdatedTo = filters.lastUpdated.to.toISOString();
  }

  if (filters?.includeHidden !== undefined) {
    params.includeHidden = filters.includeHidden;
  }

  return params;
}
