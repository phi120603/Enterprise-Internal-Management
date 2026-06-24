import { useQuery } from "@tanstack/react-query";
import { planService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type PlanDtoType,
  type PlanCreateContextDomain,
} from "../../entities/plan";

type UsePlanCreateContextParams = {
  projectId: string;
  planType: PlanDtoType;
};

export function usePlanCreateContext({
  projectId,
  planType,
}: UsePlanCreateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<PlanCreateContextDomain>({
    queryKey: [
      ...QUERY_KEYS.planning.planCreateContext,
      { projectId, planType },
    ],

    queryFn: useMock
      ? async () => ({ designPlan: null })
      : async () => planService.getPlanCreateContext(projectId, planType),
  });

  return {
    response: result.data ?? null,
    designPlan: result.data?.designPlan ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
