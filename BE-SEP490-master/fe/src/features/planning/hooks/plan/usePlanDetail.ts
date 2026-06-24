import { useQuery } from "@tanstack/react-query";
import { planService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockPlanDetail,
  type PlanDetailResponseDomain,
} from "../../entities/plan";

type UsePlanDetailParams = {
  id: string;
};

export function usePlanDetail({ id }: UsePlanDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<PlanDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.planning.planDetail, { id }],

    queryFn: useMock
      ? async () => ({
          plan: mockPlanDetail,
          perms: {
            canUpdatePlan: false,
            canCreatePhase: false,
            canViewPhaseDetail: false,
            canUpdatePhase: false,
            canCreateTask: false,
            canViewTaskDetail: false,
            canUpdateTask: false,
            canUpdateProductivity: false,
            canViewDrawingDetail: false,
            canCreateDrawing: false,
          },
        })
      : async () => planService.getPlanById(id),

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
