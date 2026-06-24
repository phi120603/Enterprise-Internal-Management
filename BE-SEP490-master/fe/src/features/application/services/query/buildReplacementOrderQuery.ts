import { type ReplacementOrderBaseFilters } from "../../entities/replacement-order";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type ReplacementOrderQuery = {
  page?: number;
  pageSize?: number;
  title?: string;
  creatorName?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildReplacementOrderQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<ReplacementOrderBaseFilters>): ReplacementOrderQuery {
  const params: ReplacementOrderQuery = {};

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

  if (filters?.title) {
    params.title = filters.title;
  }

  if (filters?.creatorName) {
    params.creatorName = filters.creatorName;
  }

  return params;
}
