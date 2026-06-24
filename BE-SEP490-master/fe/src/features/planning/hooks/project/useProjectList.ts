import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { projectService } from "../../services";
import {
  mockProjectTable,
  type ProjectFilters,
  type ProjectTableResponseDomain,
  type ProjectSortField,
} from "../../entities/project";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseProjectListParams = {
  query: TableQuery<ProjectFilters, ProjectSortField>;
  options?: TableQueryOptions;
};

export function useProjectList({ query, options }: UseProjectListParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ProjectTableResponseDomain>({
    queryKey: [...QUERY_KEYS.planning.projects, effectiveQuery],

    queryFn: useMock
      ? async () => ({
          projectList: mockProjectTable,
          perms: {
            canViewProjectDetail: false,
            canCreateProject: false,
          },
        })
      : async () => projectService.getProjects(effectiveQuery),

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
