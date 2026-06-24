import { useQuery } from "@tanstack/react-query";
import { projectService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockProjectDetail,
  type ProjectDetailResponseDomain,
} from "../../entities/project";

type UseProjectDetailParams = {
  id: string;
};

export function useProjectDetail({ id }: UseProjectDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ProjectDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.planning.projectDetail, { id }],

    queryFn: useMock
      ? async () => ({
          project: mockProjectDetail,
          perms: {
            canViewPlanDetail: false,
            canCreateDesignPlan: false,
            canCreateProductionPlan: false,
            canUpdateProject: false,
          },
        })
      : async () => projectService.getProjectById(id),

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
