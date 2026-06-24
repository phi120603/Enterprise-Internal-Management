import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ApiError } from "@/types";
import { type FabricFormData } from "../../../entities/fabric";
import { tagService } from "../../../services";

export function useCreateFabricMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, FabricFormData>({
    mutationFn: (data: FabricFormData) => tagService.createFabric(data),
    onSuccess: async () => {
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
      ]);
    },
  });
}
