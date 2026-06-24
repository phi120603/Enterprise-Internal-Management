import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { mockItemDetail, type ItemDetailResponseDomain } from "@/entities/item";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UseItemDetailParams = {
  id: string;
  warehouseId?: string;
};

export function useItemDetail({ id, warehouseId }: UseItemDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ItemDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.inventory.itemDetail, { id, warehouseId }],
    queryFn: useMock
      ? async () => ({
          item: { ...mockItemDetail, id },
          perms: {
            canUpdate: false,
            canViewVendorDetail: false,
            canViewOutboundNoteDetail: false,
          },
        })
      : async () => inventoryService.getItemById(id, warehouseId),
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
