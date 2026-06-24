import { useQuery } from "@tanstack/react-query";
import { projectService } from "../../services";
import {
  type ProjectExportDomain,
  type ProjectFilters,
  mockProjectExport,
} from "../../entities/project";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseProjectExportParams = {
  query: TableQuery<ProjectFilters>;
  options?: TableQueryOptions;
};

export function useProjectExport({ query, options }: UseProjectExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ProjectExportDomain[]>({
    queryKey: [...QUERY_KEYS.planning.projectExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockProjectExport
      : async () => projectService.getProjectsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportProjects: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
