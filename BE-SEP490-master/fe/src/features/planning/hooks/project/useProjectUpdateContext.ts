import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ProjectUpdateContextDomain } from "../../entities/project";
import { projectService } from "../../services";

type UseProjectUpdateContextParams = {
  id: string;
};

export function useProjectUpdateContext({ id }: UseProjectUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ProjectUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.planning.projectUpdateContext, { id }],

    queryFn: useMock
      ? async () => ({})
      : async () => projectService.getProjectUpdateContext(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
