import { type TableQuery } from "@/hooks/query/useTableQuery";
import { type ProposalFilters } from "../../entities/proposal";

type ProposalQuery = {
  page?: number;
  pageSize?: number;
  name?: string;
  creatorName?: string;
  sortField?: string;
  sortDirection?: string;
};

export function buildProposalQuery({
  page,
  pageSize,
  filters,
  sorts,
}: TableQuery<ProposalFilters>): ProposalQuery {
  const params: ProposalQuery = {};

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

  return params;
}
