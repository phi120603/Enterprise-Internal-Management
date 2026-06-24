import { useQuery } from "@tanstack/react-query";
import { replacementOrderService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockReplacementOrderDetailResponse,
  type ReplacementOrderDetailResponseDomain,
} from "../../entities/replacement-order";

type UseReplacementOrderDetailParams = {
  id?: string;
  lookupBy?: "id" | "applicationId";
};

export function useReplacementOrderDetail({
  id,
  lookupBy = "id",
}: UseReplacementOrderDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ReplacementOrderDetailResponseDomain | null>({
    queryKey: [
      ...QUERY_KEYS.application.replacementOrderDetail,
      { id, lookupBy },
    ],

    queryFn: id
      ? useMock
        ? async () => mockReplacementOrderDetailResponse
        : async () =>
            lookupBy === "applicationId"
              ? replacementOrderService.getReplacementOrderByApplicationId(id)
              : replacementOrderService.getReplacementOrderById(id)
      : async () => null,

    enabled: Boolean(id),
  });

  return {
    response: result.data ?? null,
    replacementOrder: result.data?.replacementOrder ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
