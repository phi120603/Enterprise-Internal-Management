import { type CollectionFilters } from "@/entities/collection";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { formatDateRangeForApi } from "@/utils";

type CollectionQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  createBy?: string;
  updateAtFrom?: string;
  updateAtTo?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildCollectionQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<CollectionFilters>): CollectionQuery {
  const params: CollectionQuery = {};

  if (page !== undefined) {
    params.page = page;
  }

  if (pageSize !== undefined) {
    params.pageSize = pageSize;
  }

  const firstSort = sorts?.[0];

  if (firstSort?.field) {
    params.sortField =
      firstSort.field === "createByName" ? "createBy" : String(firstSort.field);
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

  if (filters?.createBy) {
    params.createBy = filters.createBy;
  }

  if (filters?.updateAt) {
    const { from, to } = formatDateRangeForApi(filters.updateAt);

    if (from) {
      params.updateAtFrom = from;
    }

    if (to) {
      params.updateAtTo = to;
    }
  }

  return params;
}
