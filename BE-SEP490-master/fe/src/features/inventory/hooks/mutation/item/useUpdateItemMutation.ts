import { useMutation, useQueryClient } from "@tanstack/react-query";
import { inventoryService } from "../../../services";
import { type ItemFormData } from "@/entities/item";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateItemVariables = {
  id: string;
  data: ItemFormData;
  file?: File | Blob | null;
};

export function useUpdateItemMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateItemVariables>({
    mutationFn: ({ id, data, file }: UpdateItemVariables) =>
      inventoryService.updateItem(id, data, file),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.items,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.itemExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.itemUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.inventory.itemDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
