import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { softGrnService } from "../../services";
import {
  type SoftGrnTableResponseDomain,
  type SoftGrnFilters,
  mockSoftGrnTableResponse,
} from "../../entities/soft-grn";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseSoftGrnListParams = {
  query: TableQuery<SoftGrnFilters>;
  options?: TableQueryOptions;
};

export function useSoftGrnList({ query, options }: UseSoftGrnListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<SoftGrnTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.softGrns, effectiveQuery],
    queryFn: useMock
      ? async () => mockSoftGrnTableResponse
      : async () => softGrnService.getSoftGrns(effectiveQuery),
    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    softGrns: queryResult.data?.softGrnList ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
