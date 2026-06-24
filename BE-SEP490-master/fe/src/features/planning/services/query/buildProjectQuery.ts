import { type ProjectFilters } from "../../entities/project";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type ProjectQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  createdTimeFrom?: string;
  createdTimeTo?: string;
  planCount?: number;
  sortField?: string;
  sortDirection?: string;
};

export function buildProjectQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<ProjectFilters>): ProjectQuery {
  const params: ProjectQuery = {};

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

  if (filters?.createdTime?.from) {
    params.createdTimeFrom = filters.createdTime.from.toISOString();
  }

  if (filters?.createdTime?.to) {
    params.createdTimeTo = filters.createdTime.to.toISOString();
  }

  if (filters?.planCount !== undefined) {
    params.planCount = filters.planCount;
  }

  return params;
}
