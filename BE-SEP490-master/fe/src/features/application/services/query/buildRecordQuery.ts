import { type RecordFilters } from "../../entities/record";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type RecordQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  creatorName?: string;
  vendorName?: string;
  type?: string;
  status?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildRecordQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<RecordFilters>): RecordQuery {
  const params: RecordQuery = {};

  if (page !== undefined) {
    params.page = page;
  }

  if (pageSize !== undefined) {
    params.pageSize = pageSize;
  }

  if (filters?.title !== undefined) {
    params.name = filters.title;
  }

  if (filters?.creatorName !== undefined) {
    params.creatorName = filters.creatorName;
  }

  if (filters?.vendorName !== undefined) {
    params.vendorName = filters.vendorName;
  }

  if (filters?.type !== undefined) {
    params.type = filters.type;
  }

  if (filters?.status !== undefined) {
    params.status = filters.status;
  }

  if (sorts?.[0]) {
    params.sortField =
      sorts[0].field === "title"
        ? "name"
        : sorts[0].field === "applicationCreatedAt"
          ? "createdAt"
          : sorts[0].field;
    params.sortDirection = sorts[0].direction;
  }

  return params;
}
