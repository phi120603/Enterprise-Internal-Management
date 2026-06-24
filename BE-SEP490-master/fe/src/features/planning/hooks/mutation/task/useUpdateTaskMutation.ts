import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type ApiError } from "@/types";
import { taskService } from "../../../services";
import { type TaskFormData } from "../../../entities/task";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateTaskVariables = {
  id: string;
  data: TaskFormData;
};

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, UpdateTaskVariables>({
    mutationFn: ({ id, data }) => taskService.updateTask(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["phaseDetail", { id: variables.data.phaseId }],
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
