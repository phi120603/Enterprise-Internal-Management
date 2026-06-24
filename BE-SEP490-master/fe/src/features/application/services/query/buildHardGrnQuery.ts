import { type HardGrnBaseFilters } from "../../entities/hard-grn";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type HardGrnQuery = {
  page?: number;
  pageSize?: number;
  title?: string;
  creatorName?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildHardGrnQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<HardGrnBaseFilters>): HardGrnQuery {
  const params: HardGrnQuery = {};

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
