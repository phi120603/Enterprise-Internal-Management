import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type WarehouseCreateContextDomain } from "@/entities/warehouse";
import { inventoryService } from "../../services";

export function useWarehouseCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<WarehouseCreateContextDomain>({
    queryKey: QUERY_KEYS.inventory.warehouseCreateContext,

    queryFn: useMock
      ? async () => ({})
      : async () => inventoryService.getWarehouseCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
