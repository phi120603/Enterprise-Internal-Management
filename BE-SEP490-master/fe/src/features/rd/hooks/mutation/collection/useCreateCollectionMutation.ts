import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type CollectionFormData } from "@/entities/collection";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateCollectionMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CollectionFormData>({
    mutationFn: (data: CollectionFormData) => rdService.createCollection(data),
    onSuccess: async (_, variables) => {
      const invalidations = [
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.collections }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionUpdateContext,
        }),
      ];

      if (variables.planId) {
        invalidations.push(
          queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.planning.planDetail,
          }),
        );
      }

      await Promise.all(invalidations);
    },
  });
}
