import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockDraftDetail,
  type DraftDetailResponseDomain,
} from "@/entities/draft";

type UseDraftDetailParams = {
  id: string;
};

export function useDraftDetail({ id }: UseDraftDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DraftDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.draftDetail, { id }],

    queryFn: useMock
      ? async () => ({
          draft: mockDraftDetail,
          perms: {
            canUpdateDraft: false,
            canCreateDraft: false,
            canViewSketchDetail: false,
            canCreateTechnicalSketch: false,
          },
        })
      : async () => rdService.getDraftById(id),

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
