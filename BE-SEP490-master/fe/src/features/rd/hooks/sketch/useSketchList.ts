import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  mockSketchTable,
  type SketchFilters,
  type SketchTableResponseDomain,
} from "@/entities/sketch";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseSketchListParams = {
  query: TableQuery<SketchFilters>;
  options?: TableQueryOptions;
};

export function useSketchList({ query, options }: UseSketchListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<SketchTableResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.sketches, effectiveQuery],

    queryFn: useMock
      ? async () => ({
          sketchList: mockSketchTable,
          perms: {
            canViewSketchDetail: false,
            canCreateSketch: false,
          },
        })
      : async () => rdService.getSketches(effectiveQuery),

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
