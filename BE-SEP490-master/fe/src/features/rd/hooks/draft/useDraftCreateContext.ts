import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type DraftCreateContextDomain } from "@/entities/draft";
import { rdService } from "../../services";

export function useDraftCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DraftCreateContextDomain>({
    queryKey: QUERY_KEYS.rd.draftCreateContext,

    queryFn: useMock
      ? async () => ({ collections: [] })
      : async () => rdService.getDraftCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
