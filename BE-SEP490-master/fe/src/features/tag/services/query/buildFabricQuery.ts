import { type TableQuery } from "@/hooks/query/useTableQuery";
import { type FabricFilters } from "../../entities/fabric";

type FabricQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  material?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildFabricQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<FabricFilters>): FabricQuery {
  const params: FabricQuery = {};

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

  if (filters?.code) {
    params.code = filters.code;
  }

  if (filters?.material) {
    params.material = filters.material;
  }

  return params;
}
