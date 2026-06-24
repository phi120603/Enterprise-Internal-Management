import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { replacementOrderService } from "../../services";
import {
  type ReplacementOrderCreateContextDomain,
  mockReplacementOrderCreateContext,
} from "../../entities/replacement-order";

export function useReplacementOrderCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ReplacementOrderCreateContextDomain>({
    queryKey: QUERY_KEYS.application.replacementOrderCreateContext,
    queryFn: useMock
      ? async () => mockReplacementOrderCreateContext
      : async () => replacementOrderService.getReplacementOrderCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
