import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { outboundNoteService } from "../../services";
import {
  type OutboundNoteCreateContextDomain,
  mockOutboundNoteCreateContext,
} from "../../entities/outbound-note";

export function useOutboundNoteCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<OutboundNoteCreateContextDomain>({
    queryKey: QUERY_KEYS.application.outboundNoteCreateContext,
    queryFn: useMock
      ? async () => mockOutboundNoteCreateContext
      : async () => outboundNoteService.getOutboundNoteCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
