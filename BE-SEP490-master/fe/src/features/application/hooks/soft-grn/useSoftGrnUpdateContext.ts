import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type SoftGrnUpdateContextDomain,
  mockSoftGrnUpdateContext,
} from "../../entities/soft-grn";
import { softGrnService } from "../../services";

type UseSoftGrnUpdateContextParams = {
  id: string;
};

export function useSoftGrnUpdateContext({ id }: UseSoftGrnUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SoftGrnUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.application.softGrnUpdateContext, { id }],
    queryFn: useMock
      ? async () => mockSoftGrnUpdateContext
      : async () => softGrnService.getSoftGrnUpdateContext(id),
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
