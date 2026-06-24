import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { mockItemDetail, type ItemUpdateContextDomain } from "@/entities/item";
import { inventoryService } from "../../services";

type UseItemUpdateContextParams = {
  id: string;
};

export function useItemUpdateContext({ id }: UseItemUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ItemUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.inventory.itemUpdateContext, { id }],

    queryFn: useMock
      ? async () => ({ item: mockItemDetail })
      : async () => inventoryService.getItemUpdateContext(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    item: result.data?.item ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
