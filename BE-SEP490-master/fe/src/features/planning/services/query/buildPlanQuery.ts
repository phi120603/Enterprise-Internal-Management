import { type PlanFilters } from "../../entities/plan";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type PlanQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  fullName?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildPlanQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<PlanFilters>): PlanQuery {
  const params: PlanQuery = {};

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

  if (filters?.fullName) {
    params.fullName = filters.fullName;
  }

  return params;
}
