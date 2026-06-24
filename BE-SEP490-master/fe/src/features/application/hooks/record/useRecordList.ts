import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { recordService } from "../../services";
import {
  mockRecordTableResponse,
  type RecordTableResponseDomain,
  type RecordFilters,
  type RecordSortField,
} from "../../entities/record";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseRecordListParams = {
  query: TableQuery<RecordFilters, RecordSortField>;
  options?: TableQueryOptions;
};

export function useRecordList({ query, options }: UseRecordListParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<RecordTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.records, effectiveQuery],

    queryFn: useMock
      ? async () => mockRecordTableResponse
      : async () => recordService.getRecords(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
