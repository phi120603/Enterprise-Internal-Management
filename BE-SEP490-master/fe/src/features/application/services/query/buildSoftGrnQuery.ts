import { type SoftGrnFilters } from "../../entities/soft-grn";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type SoftGrnQuery = {
  page?: number;
  pageSize?: number;
  title?: string;
  creatorName?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildSoftGrnQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<SoftGrnFilters>): SoftGrnQuery {
  const params: SoftGrnQuery = {};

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
