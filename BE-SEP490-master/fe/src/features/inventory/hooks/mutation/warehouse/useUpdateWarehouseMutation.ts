import { useMutation, useQueryClient } from "@tanstack/react-query";
import { inventoryService } from "../../../services";
import { type WarehouseFormData } from "@/entities/warehouse";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateWarehouseVariables = {
  id: string;
  data: WarehouseFormData;
};

export function useUpdateWarehouseMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateWarehouseVariables>({
    mutationFn: ({ id, data }: UpdateWarehouseVariables) =>
      inventoryService.updateWarehouse(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.warehouses,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.warehouseCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.inventory.warehouseUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.inventory.warehouseDetail,
            { id: variables.id },
          ],
        }),
      ]);
    },
  });
}
