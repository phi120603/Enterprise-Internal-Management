import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  type SoftGrnCreateContextDomain,
  mockSoftGrnCreateContext,
} from "../../entities/soft-grn";
import { softGrnService } from "../../services";

export function useSoftGrnCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SoftGrnCreateContextDomain>({
    queryKey: QUERY_KEYS.application.softGrnCreateContext,
    queryFn: useMock
      ? async () => mockSoftGrnCreateContext
      : async () => softGrnService.getSoftGrnCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
