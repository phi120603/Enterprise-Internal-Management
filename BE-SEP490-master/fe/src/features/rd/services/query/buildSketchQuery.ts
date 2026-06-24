import {
  SKETCH_STATUS_UI_TO_DOMAIN,
  type SketchFilters,
} from "@/entities/sketch";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { formatDateRangeForApi } from "@/utils";

type SketchQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  type?: string;
  status?: string;
  versionNo?: number;
  createBy?: string;
  updateAtFrom?: string;
  updateAtTo?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildSketchQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<SketchFilters>): SketchQuery {
  const params: SketchQuery = {};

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

  if (filters?.type) {
    params.type = filters.type;
  }

  if (filters?.status) {
    params.status = SKETCH_STATUS_UI_TO_DOMAIN[filters.status];
  }

  if (filters?.versionNo !== undefined) {
    params.versionNo = filters.versionNo;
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
