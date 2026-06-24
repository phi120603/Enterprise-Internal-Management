import { type WarehouseFilters } from "@/entities/warehouse";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type WarehouseQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  sortField?: string;
  sortDirection?: string;
  warehouseType?: string;
};

export function buildWarehouseQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<WarehouseFilters>): WarehouseQuery {
  const params: WarehouseQuery = {};

  if (page !== undefined) {
    params.page = page;
  }

  if (pageSize !== undefined) {
    params.pageSize = pageSize;
  }

  const firstSort = sorts?.[0];

  if (firstSort?.field) {
    params.sortField = String(firstSort.field);
  }

  if (firstSort?.direction) {
    params.sortDirection = firstSort.direction;
  }

  if (filters?.name) {
    params.name = filters.name;
  }

  if (filters?.createdAt?.from) {
    params.createdAtFrom = filters.createdAt.from.toISOString();
  }

  if (filters?.createdAt?.to) {
    params.createdAtTo = filters.createdAt.to.toISOString();
  }

  if (filters?.warehouseType) {
    params.warehouseType = filters.warehouseType;
  }

  return params;
}
