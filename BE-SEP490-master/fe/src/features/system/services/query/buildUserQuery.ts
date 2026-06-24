import { type UserFilters } from "@/entities/user";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type UserQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  department?: string;
  role?: string;
  status?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildUserQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<UserFilters>): UserQuery {
  const params: UserQuery = {};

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

  if (filters?.department) {
    params.department = filters.department;
  }

  if (filters?.role) {
    params.role = filters.role;
  }

  if (filters?.status) {
    params.status = filters.status;
  }

  return params;
}
