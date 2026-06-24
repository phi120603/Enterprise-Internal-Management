import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockFabricDetail,
  type FabricUpdateContextDomain,
  type FabricDetailDomain,
} from "../../entities/fabric";
import { tagService } from "../../services";

type UseFabricUpdateContextParams = {
  id: string;
};

export function useFabricUpdateContext({ id }: UseFabricUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<FabricUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.tag.fabricUpdateContext, { id }],

    queryFn: useMock
      ? async () => ({ fabric: mockFabricDetail.fabricCategory })
      : async () => tagService.getFabricUpdateContext(id),

    enabled: !!id,
  });

  const fabric: FabricDetailDomain | null = result.data?.fabric ?? null;

  return {
    response: result.data ?? null,
    fabric,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
