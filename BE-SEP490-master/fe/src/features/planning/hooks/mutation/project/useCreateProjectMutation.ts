import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "../../../services";
import { type ProjectFormData } from "../../../entities/project";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateProjectMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, ProjectFormData>({
    mutationFn: (data: ProjectFormData) => projectService.createProject(data),
    onSuccess: async () => {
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
      ]);
    },
  });
}
