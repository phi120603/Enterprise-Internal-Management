import { parsePositiveInt } from "../query.util";
import { QUERY_PARAM_KEYS } from "@/data/config/query/query-params.config";
import { updateSearchParam } from "./shared";

type PaginationSearchParamOptions = {
  pageParamName?: string;
  pageSizeParamName?: string;
};

export function getTablePaginationFromSearchParams(
  searchParams: URLSearchParams,
  {
    pageParamName = QUERY_PARAM_KEYS.page,
    pageSizeParamName = QUERY_PARAM_KEYS.pageSize,
  }: PaginationSearchParamOptions = {},
) {
  return {
    page: parsePositiveInt(searchParams.get(pageParamName)),
    pageSize: parsePositiveInt(searchParams.get(pageSizeParamName)),
  };
}

export function syncTablePaginationSearchParams(
  searchParams: URLSearchParams,
  pagination: { page?: number; pageSize?: number },
  {
    pageParamName = QUERY_PARAM_KEYS.page,
    pageSizeParamName = QUERY_PARAM_KEYS.pageSize,
  }: PaginationSearchParamOptions = {},
): boolean {
  let didChange = false;

  didChange =
    updateSearchParam(
      searchParams,
      pageParamName,
      pagination.page !== undefined ? String(pagination.page) : undefined,
    ) || didChange;

  didChange =
    updateSearchParam(
      searchParams,
      pageSizeParamName,
      pagination.pageSize !== undefined
        ? String(pagination.pageSize)
        : undefined,
    ) || didChange;

  return didChange;
}
