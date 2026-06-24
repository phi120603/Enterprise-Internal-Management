import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { accountingService } from "../../services";
import {
  mockUncTable,
  type UncFilters,
  type UncTableDomain,
} from "../../entities/unc";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseUncListParams = {
  query: TableQuery<UncFilters>;
  options?: TableQueryOptions;
};

export function useUncList({ query, options }: UseUncListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<UncTableDomain[]>({
    queryKey: [...QUERY_KEYS.accounting.uncs, effectiveQuery],

    queryFn: useMock
      ? async () => mockUncTable
      : async () => accountingService.getUncs(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    uncs: (queryResult.data as UncTableDomain[]) ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
