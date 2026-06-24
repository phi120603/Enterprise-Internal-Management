import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockFabricDetail,
  type FabricDetailResponseDomain,
} from "../../entities/fabric";
import { tagService } from "../../services";

type UseFabricDetailParams = {
  id: string;
};

export function useFabricDetail({ id }: UseFabricDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<FabricDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.tag.fabricDetail, { id }],

    queryFn: useMock
      ? async () => mockFabricDetail
      : async () => tagService.getFabricById(id),

    enabled: !!id,
  });

  return {
    response: (result.data as FabricDetailResponseDomain) ?? null,
    fabric: result.data?.fabricCategory ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
