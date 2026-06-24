import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { hardGrnService } from "../../services";
import {
  type HardGrnCreateContextDomain,
  mockHardGrnCreateContext,
} from "../../entities/hard-grn";

export function useHardGrnCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<HardGrnCreateContextDomain>({
    queryKey: QUERY_KEYS.application.hardGrnCreateContext,
    queryFn: useMock
      ? async () => mockHardGrnCreateContext
      : async () => hardGrnService.getHardGrnCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
