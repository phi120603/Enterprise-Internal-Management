import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type ApiError } from "@/types";
import { taskService } from "../../../services";
import { type TaskFormData } from "../../../entities/task";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, TaskFormData>({
    mutationFn: (data: TaskFormData) => taskService.createTask(data),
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
