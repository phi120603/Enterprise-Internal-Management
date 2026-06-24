import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { APP_CONFIG } from "@/data/config/app.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";
import {
  mockFabricTable,
  type FabricFilters,
  type FabricSortField,
  type FabricTableResponseDomain,
  type FabricTableDomain,
} from "../../entities/fabric";
import { tagService } from "../../services";

type UseFabricListParams = {
  query: TableQuery<FabricFilters, FabricSortField>;
  options?: TableQueryOptions;
};

export function useFabricList({ query, options }: UseFabricListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<FabricTableResponseDomain>({
    queryKey: [...QUERY_KEYS.tag.fabrics, effectiveQuery],

    queryFn: useMock
      ? async () => mockFabricTable
      : async () => tagService.getFabrics(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: (queryResult.data as FabricTableResponseDomain) ?? null,
    fabrics: (queryResult.data?.fabricCategoryList ??
      []) as FabricTableDomain[],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
