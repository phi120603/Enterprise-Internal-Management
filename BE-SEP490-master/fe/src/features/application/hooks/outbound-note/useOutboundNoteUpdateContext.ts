import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { outboundNoteService } from "../../services";
import {
  type OutboundNoteUpdateContextDomain,
  mockOutboundNoteUpdateContext,
} from "../../entities/outbound-note";

type UseOutboundNoteUpdateContextParams = {
  id: string;
};

export function useOutboundNoteUpdateContext({
  id,
}: UseOutboundNoteUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<OutboundNoteUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.application.outboundNoteUpdateContext, { id }],
    queryFn: useMock
      ? async () => mockOutboundNoteUpdateContext
      : async () => outboundNoteService.getOutboundNoteUpdateContext(id),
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
