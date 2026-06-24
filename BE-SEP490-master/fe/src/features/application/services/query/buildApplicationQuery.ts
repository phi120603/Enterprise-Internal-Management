import { type ApplicationFilters } from "../../entities/application";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type ApplicationQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  creatorName?: string;
  type?: string;
  status?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
  approvalStep?: number;
  sortField?: string;
  sortDirection?: string;
};

export function buildApplicationQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<ApplicationFilters>): ApplicationQuery {
  const params: ApplicationQuery = {};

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

  if (filters?.creatorName) {
    params.creatorName = filters.creatorName;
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

  if (filters?.approvalStep !== undefined) {
    params.approvalStep = filters.approvalStep;
  }

  return params;
}
