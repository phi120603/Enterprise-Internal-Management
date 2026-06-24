import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  mockCollectionTable,
  type CollectionTableResponseDomain,
  type CollectionFilters,
  type CollectionSortField,
} from "@/entities/collection";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseCollectionListParams = {
  query: TableQuery<CollectionFilters, CollectionSortField>;
  options?: TableQueryOptions;
};

export function useCollectionList({ query, options }: UseCollectionListParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<CollectionTableResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.collections, effectiveQuery],

    queryFn: useMock
      ? async () => ({
          collectionList: mockCollectionTable,
          perms: {
            canViewCollectionDetail: false,
            canCreateCollection: false,
          },
        })
      : async () => rdService.getCollections(effectiveQuery),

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
