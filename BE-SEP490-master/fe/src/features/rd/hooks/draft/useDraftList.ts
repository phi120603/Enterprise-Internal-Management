import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  mockDraftTable,
  type DraftTableResponseDomain,
  type DraftFilters,
  type DraftSortField,
} from "@/entities/draft";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseDraftListParams = {
  query: TableQuery<DraftFilters, DraftSortField>;
  options?: TableQueryOptions;
};

export function useDraftList({ query, options }: UseDraftListParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<DraftTableResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.drafts, effectiveQuery],

    queryFn: useMock
      ? async () => ({
          draftList: mockDraftTable,
          perms: {
            canViewDraftDetail: false,
            canCreateDraft: false,
          },
        })
      : async () => rdService.getDrafts(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data ?? null,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
