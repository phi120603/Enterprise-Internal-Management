import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { qcService } from "../../services";
import {
  type QcCreateContextDomain,
  mockQcCreateContext,
} from "../../entities/qc";

export function useQcCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<QcCreateContextDomain>({
    queryKey: QUERY_KEYS.application.qcCreateContext,
    queryFn: useMock
      ? async () => mockQcCreateContext
      : async () => qcService.getQcCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
