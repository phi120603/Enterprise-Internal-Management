import { type UncFilters } from "../../entities/unc";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type UncQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildUncQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<UncFilters>): UncQuery {
  const params: UncQuery = {};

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

  return params;
}
