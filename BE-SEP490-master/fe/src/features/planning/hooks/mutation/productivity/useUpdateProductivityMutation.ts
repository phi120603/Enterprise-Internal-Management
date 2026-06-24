import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type ApiError } from "@/types";
import { productivityService } from "../../../services";
import { type ProductivityFormData } from "../../../entities/productivity";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateProductivityVariables = {
  id: string;
  phaseId: string;
  data: ProductivityFormData;
};

export function useUpdateProductivityMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, UpdateProductivityVariables>({
    mutationFn: ({ id, data }: UpdateProductivityVariables) =>
      productivityService.updateProductivity(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["phaseDetail", { id: variables.phaseId }],
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.planDetail,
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
