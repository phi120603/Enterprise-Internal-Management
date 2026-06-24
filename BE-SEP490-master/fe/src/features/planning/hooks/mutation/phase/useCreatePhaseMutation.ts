import { useMutation, useQueryClient } from "@tanstack/react-query";
import { phaseService } from "../../../services";
import { type PhaseFormData } from "../../../entities/phase";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreatePhaseMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, PhaseFormData>({
    mutationFn: (data: PhaseFormData) => phaseService.createPhase(data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["phases"] }),
        queryClient.invalidateQueries({ queryKey: ["phaseExport"] }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.planning.planDetail,
            { id: variables.planId },
          ],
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
