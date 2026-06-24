import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type HardGrnUpdateContextDomain,
  mockHardGrnUpdateContext,
} from "../../entities/hard-grn";
import { hardGrnService } from "../../services";

type UseHardGrnUpdateContextParams = {
  id: string;
};

export function useHardGrnUpdateContext({ id }: UseHardGrnUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<HardGrnUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.application.hardGrnUpdateContext, { id }],
    queryFn: useMock
      ? async () => mockHardGrnUpdateContext
      : async () => hardGrnService.getHardGrnUpdateContext(id),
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
