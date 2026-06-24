import { useMutation, useQueryClient } from "@tanstack/react-query";
import { planService } from "../../../services";
import { type PlanFormData } from "../../../entities/plan";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdatePlanVariables = {
  id: string;
  data: PlanFormData;
};

export function useUpdatePlanMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, UpdatePlanVariables>({
    mutationFn: ({ id, data }) => planService.updatePlan(id, data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.planning.plans }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.planDetail,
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
