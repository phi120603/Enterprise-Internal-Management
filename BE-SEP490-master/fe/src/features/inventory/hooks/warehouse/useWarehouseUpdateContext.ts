import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockWarehouseDetail,
  type WarehouseUpdateContextDomain,
} from "@/entities/warehouse";
import { inventoryService } from "../../services";

type UseWarehouseUpdateContextParams = {
  id: string;
};

export function useWarehouseUpdateContext({
  id,
}: UseWarehouseUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<WarehouseUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.inventory.warehouseUpdateContext, { id }],

    queryFn: useMock
      ? async () => ({ warehouse: mockWarehouseDetail })
      : async () => inventoryService.getWarehouseUpdateContext(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    warehouse: result.data?.warehouse ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
