import { useMutation, useQueryClient } from "@tanstack/react-query";
import { planService } from "../../../services";
import { type PlanFormData } from "../../../entities/plan";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreatePlanMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, PlanFormData>({
    mutationFn: (data: PlanFormData) => planService.createPlan(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.planning.plans }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.planCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.planExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projects,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projectDetail,
        }),
      ]);
    },
  });
}
