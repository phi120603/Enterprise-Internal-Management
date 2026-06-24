import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type CollectionFormData } from "@/entities/collection";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateCollectionVariables = {
  id: string;
  data: CollectionFormData;
};

export function useUpdateCollectionMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateCollectionVariables>({
    mutationFn: ({ id, data }: UpdateCollectionVariables) =>
      rdService.updateCollection(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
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
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.rd.collectionDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
