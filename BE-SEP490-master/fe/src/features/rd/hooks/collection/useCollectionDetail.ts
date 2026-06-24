import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockCollectionDetail,
  type CollectionDetailResponseDomain,
} from "@/entities/collection";

type UseCollectionDetailParams = {
  id: string;
};

export function useCollectionDetail({ id }: UseCollectionDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<CollectionDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.collectionDetail, { id }],

    queryFn: useMock
      ? async () => ({
          collection: mockCollectionDetail,
          perms: {
            canUpdateCollection: false,
            canCreateCollection: false,
            canViewDraftDetail: false,
            canCreateDraft: false,
          },
        })
      : async () => rdService.getCollectionById(id),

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
