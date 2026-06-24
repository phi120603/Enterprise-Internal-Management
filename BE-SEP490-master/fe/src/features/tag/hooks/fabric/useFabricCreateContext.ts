import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type FabricCreateContextDomain } from "../../entities/fabric";
import { tagService } from "../../services";

export function useFabricCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<FabricCreateContextDomain>({
    queryKey: QUERY_KEYS.tag.fabricCreateContext,

    queryFn: useMock
      ? async () => ({})
      : async () => tagService.getFabricCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
