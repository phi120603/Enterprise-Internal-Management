import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { outboundNoteService } from "../../services";
import {
  type OutboundNoteBaseFilters,
  type OutboundNoteTableResponseDomain,
  mockOutboundNoteTableResponse,
} from "../../entities/outbound-note";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseOutboundNoteListParams = {
  query: TableQuery<OutboundNoteBaseFilters>;
  options?: TableQueryOptions;
};

export function useOutboundNoteList({
  query,
  options,
}: UseOutboundNoteListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<OutboundNoteTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.outboundNotes, effectiveQuery],

    queryFn: useMock
      ? async () => mockOutboundNoteTableResponse
      : async () => outboundNoteService.getOutboundNotes(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data,
    outboundNotes: queryResult.data?.outboundNoteList ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
