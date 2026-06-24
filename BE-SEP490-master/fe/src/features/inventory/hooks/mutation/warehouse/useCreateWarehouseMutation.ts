import { useMutation, useQueryClient } from "@tanstack/react-query";
import { inventoryService } from "../../../services";
import { type WarehouseFormData } from "@/entities/warehouse";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateWarehouseMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, WarehouseFormData>({
    mutationFn: (data: WarehouseFormData) =>
      inventoryService.createWarehouse(data),
    onSuccess: async () => {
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
      ]);
    },
  });
}
