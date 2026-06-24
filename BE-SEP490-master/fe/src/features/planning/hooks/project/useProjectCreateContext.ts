import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ProjectCreateContextDomain } from "../../entities/project";
import { projectService } from "../../services";

export function useProjectCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ProjectCreateContextDomain>({
    queryKey: QUERY_KEYS.planning.projectCreateContext,

    queryFn: useMock
      ? async () => ({})
      : async () => projectService.getProjectCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
