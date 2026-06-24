import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { hardGrnService } from "../../services";
import {
  type HardGrnBaseFilters,
  type HardGrnTableResponseDomain,
  mockHardGrnTableResponse,
} from "../../entities/hard-grn";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseHardGrnListParams = {
  query: TableQuery<HardGrnBaseFilters>;
  options?: TableQueryOptions;
};

export function useHardGrnList({ query, options }: UseHardGrnListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<HardGrnTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.hardGrns, effectiveQuery],

    queryFn: useMock
      ? async () => mockHardGrnTableResponse
      : async () => hardGrnService.getHardGrns(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    hardGrns: queryResult.data?.hardGrnList ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
