import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { type TableQueryOptions } from "@/types";
import { buildTableQuery } from "@/utils/query.util";
import {
  type FabricExportDomain,
  type FabricFilters,
  mockFabricExport,
} from "../../entities/fabric";
import { tagService } from "../../services";

type UseFabricExportParams = {
  query: TableQuery<FabricFilters>;
  options?: TableQueryOptions;
};

export function useFabricExport({ query, options }: UseFabricExportParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<FabricExportDomain[]>({
    queryKey: [...QUERY_KEYS.tag.fabricExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockFabricExport
      : async () => tagService.getFabricsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportFabrics: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
