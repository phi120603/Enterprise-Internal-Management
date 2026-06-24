import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ApiError } from "@/types";
import { type FabricFormData } from "../../../entities/fabric";
import { tagService } from "../../../services";

type UpdateFabricVariables = {
  id: string;
  data: FabricFormData;
};

export function useUpdateFabricMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateFabricVariables>({
    mutationFn: ({ id, data }: UpdateFabricVariables) =>
      tagService.updateFabric(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tag.fabrics }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.tag.fabricExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.tag.fabricCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.tag.fabricUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.tag.fabricDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
