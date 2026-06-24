import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "../../services";
import {
  mockWarehouseDetail,
  type WarehouseDetailResponseDomain,
} from "@/entities/warehouse";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UseWarehouseDetailParams = {
  id: string;
};

export function useWarehouseDetail({ id }: UseWarehouseDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<WarehouseDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.inventory.warehouseDetail, { id }],
    queryFn: useMock
      ? async () => ({
          warehouse: { ...mockWarehouseDetail, id },
          perms: {
            canUpdate: false,
            canViewItemDetail: false,
          },
        })
      : async () => inventoryService.getWarehouseById(id),
    enabled: !!id,
  });

  const response = result.data ?? null;

  return {
    response,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
