import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { qcService } from "../../services";
import {
  type QcBaseFilters,
  type QcTableResponseDomain,
  mockQcTableResponse,
} from "../../entities/qc";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseQcListParams = {
  query: TableQuery<QcBaseFilters>;
  options?: TableQueryOptions;
};

export function useQcList({ query, options }: UseQcListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<QcTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.qcs, effectiveQuery],

    queryFn: useMock
      ? async () => mockQcTableResponse
      : async () => qcService.getQcs(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    qcs: queryResult.data?.qcList ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
