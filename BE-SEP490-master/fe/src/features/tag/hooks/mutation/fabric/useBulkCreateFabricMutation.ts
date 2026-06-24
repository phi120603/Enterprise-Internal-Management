import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ApiError } from "@/types";
import { type FabricBulkCreateDto } from "../../../entities/fabric";
import { tagService } from "../../../services";

export function useBulkCreateFabricMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, FabricBulkCreateDto>({
    mutationFn: (data: FabricBulkCreateDto) =>
      tagService.bulkCreateFabric(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tag.fabrics }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.tag.fabricExport,
        }),
      ]);
    },
  });
}
