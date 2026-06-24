import { useMutation, useQueryClient } from "@tanstack/react-query";
import { phaseService } from "../../../services";
import { type PhaseFormData } from "../../../entities/phase";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdatePhaseVariables = {
  id: string;
  data: PhaseFormData;
};

export function useUpdatePhaseMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, UpdatePhaseVariables>({
    mutationFn: ({ id, data }) => phaseService.updatePhase(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["phases"] }),
        queryClient.invalidateQueries({ queryKey: ["phaseExport"] }),
        queryClient.invalidateQueries({
          queryKey: ["phaseDetail", { id: variables.id }],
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
