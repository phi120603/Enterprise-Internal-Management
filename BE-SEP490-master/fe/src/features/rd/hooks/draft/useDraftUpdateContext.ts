import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { mockDraftDetail, type DraftDetailDomain } from "@/entities/draft";
import { rdService } from "../../services";

type UseDraftUpdateContextParams = {
  id: string;
};

export function useDraftUpdateContext({ id }: UseDraftUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DraftDetailDomain>({
    queryKey: [...QUERY_KEYS.rd.draftUpdateContext, { id }],

    queryFn: useMock
      ? async () => mockDraftDetail
      : async () => rdService.getDraftUpdateContext(id),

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
