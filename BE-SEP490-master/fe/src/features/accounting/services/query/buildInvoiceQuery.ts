import { type InvoiceFilters } from "../../entities/invoice";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type InvoiceQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildInvoiceQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<InvoiceFilters>): InvoiceQuery {
  const params: InvoiceQuery = {};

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

  return params;
}
