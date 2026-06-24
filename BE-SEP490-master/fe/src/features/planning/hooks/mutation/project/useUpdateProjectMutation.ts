import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "../../../services";
import { type ProjectFormData } from "../../../entities/project";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateProjectVariables = {
  id: string;
  data: ProjectFormData;
};

export function useUpdateProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateProjectVariables>({
    mutationFn: ({ id, data }: UpdateProjectVariables) =>
      projectService.updateProject(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projects,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projectCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projectUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.planning.projectExport,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.planning.projectDetail,
            { id: variables.id },
          ],
        }),
      ]);
    },
  });
}
