import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type CollectionCreateContextDomain } from "@/entities/collection";
import { rdService } from "../../services";

export function useCollectionCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<CollectionCreateContextDomain>({
    queryKey: QUERY_KEYS.rd.collectionCreateContext,

    queryFn: useMock
      ? async () => ({ designPlans: [] })
      : async () => rdService.getCollectionCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
