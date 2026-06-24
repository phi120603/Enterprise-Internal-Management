import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockCollectionDetail,
  type CollectionDetailDomain,
} from "@/entities/collection";
import { rdService } from "../../services";

type UseCollectionUpdateContextParams = {
  id: string;
};

export function useCollectionUpdateContext({
  id,
}: UseCollectionUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<CollectionDetailDomain>({
    queryKey: [...QUERY_KEYS.rd.collectionUpdateContext, { id }],

    queryFn: useMock
      ? async () => mockCollectionDetail
      : async () => rdService.getCollectionUpdateContext(id),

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
