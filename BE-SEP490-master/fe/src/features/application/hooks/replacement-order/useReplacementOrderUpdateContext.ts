import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type ReplacementOrderUpdateContextDomain,
  mockReplacementOrderUpdateContext,
} from "../../entities/replacement-order";
import { replacementOrderService } from "../../services";

type UseReplacementOrderUpdateContextParams = {
  id: string;
};

export function useReplacementOrderUpdateContext({
  id,
}: UseReplacementOrderUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ReplacementOrderUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.application.replacementOrderUpdateContext, { id }],
    queryFn: useMock
      ? async () => mockReplacementOrderUpdateContext
      : async () =>
          replacementOrderService.getReplacementOrderUpdateContext(id),
    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
