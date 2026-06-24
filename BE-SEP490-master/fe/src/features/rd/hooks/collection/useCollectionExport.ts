import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  type CollectionExportDomain,
  type CollectionFilters,
  mockCollectionExport,
} from "@/entities/collection";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseCollectionExportParams = {
  query: TableQuery<CollectionFilters>;
  options?: TableQueryOptions;
};

export function useCollectionExport({
  query,
  options,
}: UseCollectionExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<CollectionExportDomain[]>({
    queryKey: [...QUERY_KEYS.rd.collectionExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockCollectionExport
      : async () => rdService.getCollectionsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportCollections: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
