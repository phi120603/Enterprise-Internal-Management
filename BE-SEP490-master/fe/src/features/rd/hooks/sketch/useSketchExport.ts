import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  type SketchExportDomain,
  type SketchFilters,
  mockSketchExport,
} from "@/entities/sketch";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseSketchExportParams = {
  query: TableQuery<SketchFilters>;
  options?: TableQueryOptions;
};

export function useSketchExport({ query, options }: UseSketchExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<SketchExportDomain[]>({
    queryKey: [...QUERY_KEYS.rd.sketchExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockSketchExport
      : async () => rdService.getSketchesExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportSketches: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
