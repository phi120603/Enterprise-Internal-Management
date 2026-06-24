import { DEFAULT_TABLE_QUERY_OPTIONS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { type TableQueryOptions } from "@/types";
import { type TableFilters } from "@/types";

export function parsePositiveInt(value: string | null): number | undefined {
  if (!value) return undefined;

  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    return undefined;
  }

  return parsed;
}

export function buildTableQuery<
  TFilters extends TableFilters,
  TSort extends string = string,
>(
  query: TableQuery<TFilters, TSort>,
  options?: TableQueryOptions,
): TableQuery<TFilters, TSort> {
  const config = {
    ...DEFAULT_TABLE_QUERY_OPTIONS,
    ...options,
  };

  return {
    ...(config.pagination && {
      page: query.page,
      pageSize: query.pageSize,
    }),

    ...(config.filters && {
      filters: query.filters,
    }),

    ...(config.sorts && {
      sorts: query.sorts,
    }),
  };
}
