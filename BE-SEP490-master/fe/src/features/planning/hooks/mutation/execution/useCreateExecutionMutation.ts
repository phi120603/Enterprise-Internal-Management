import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type ApiError } from "@/types";
import { executionService } from "../../../services";
import { type ExecutionFormData } from "../../../entities/execution";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type CreateExecutionVariables = {
  phaseId: string;
  data: ExecutionFormData;
};

export function useCreateExecutionMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CreateExecutionVariables>({
    mutationFn: ({ data }: CreateExecutionVariables) =>
      executionService.createExecution(data),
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
