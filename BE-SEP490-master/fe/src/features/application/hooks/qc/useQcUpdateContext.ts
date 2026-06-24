import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type QcUpdateContextDomain,
  mockQcUpdateContext,
} from "../../entities/qc";
import { qcService } from "../../services";

type UseQcUpdateContextParams = {
  id: string;
};

export function useQcUpdateContext({ id }: UseQcUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<QcUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.application.qcUpdateContext, { id }],
    queryFn: useMock
      ? async () => mockQcUpdateContext
      : async () => qcService.getQcUpdateContext(id),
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
