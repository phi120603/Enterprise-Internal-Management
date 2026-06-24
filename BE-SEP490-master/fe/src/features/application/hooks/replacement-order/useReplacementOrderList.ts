import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { replacementOrderService } from "../../services";
import {
  type ReplacementOrderBaseFilters,
  type ReplacementOrderTableResponseDomain,
  mockReplacementOrderTableResponse,
} from "../../entities/replacement-order";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseReplacementOrderListParams = {
  query: TableQuery<ReplacementOrderBaseFilters>;
  options?: TableQueryOptions;
};

export function useReplacementOrderList({
  query,
  options,
}: UseReplacementOrderListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ReplacementOrderTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.replacementOrders, effectiveQuery],

    queryFn: useMock
      ? async () => mockReplacementOrderTableResponse
      : async () =>
          replacementOrderService.getReplacementOrders(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    replacementOrders: queryResult.data?.replacementOrderList ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
