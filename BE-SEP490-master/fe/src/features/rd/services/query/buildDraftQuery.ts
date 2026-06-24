import { type DraftFilters } from "@/entities/draft";
import { DRAFT_STATUS_UI_TO_DOMAIN } from "@/entities/draft";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { formatDateRangeForApi } from "@/utils";

type DraftQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  version?: number;
  status?: string;
  createBy?: string;
  updateAtFrom?: string;
  updateAtTo?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildDraftQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<DraftFilters>): DraftQuery {
  const params: DraftQuery = {};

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

  if (filters?.version !== undefined) {
    params.version = filters.version;
  }

  if (filters?.status) {
    params.status = DRAFT_STATUS_UI_TO_DOMAIN[filters.status];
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
