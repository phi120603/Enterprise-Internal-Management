import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type CollectionBulkCreateDto } from "@/entities/collection";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useBulkCreateCollectionMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CollectionBulkCreateDto>({
    mutationFn: (data: CollectionBulkCreateDto) =>
      rdService.bulkCreateCollection(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collections,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionExport,
        }),
      ]);
    },
  });
}
