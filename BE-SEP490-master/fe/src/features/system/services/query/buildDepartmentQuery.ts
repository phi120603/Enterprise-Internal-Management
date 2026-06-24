import { type DepartmentFilters } from "@/entities/department";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type DepartmentQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  status?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildDepartmentQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<DepartmentFilters>): DepartmentQuery {
  const params: DepartmentQuery = {};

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

  if (filters?.status) {
    params.status = filters.status;
  }

  return params;
}
