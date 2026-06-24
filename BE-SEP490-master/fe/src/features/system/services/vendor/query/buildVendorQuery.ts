import { type VendorFilters } from "@/entities/vendor";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type VendorQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  type?: string;
  status?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildVendorQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<VendorFilters>): VendorQuery {
  const params: VendorQuery = {};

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

  if (filters?.type) {
    params.type = filters.type;
  }

  if (filters?.status) {
    params.status = filters.status;
  }

  if (filters?.createdAt?.from) {
    params.createdAtFrom = filters.createdAt.from.toISOString();
  }

  if (filters?.createdAt?.to) {
    params.createdAtTo = filters.createdAt.to.toISOString();
  }

  return params;
}
