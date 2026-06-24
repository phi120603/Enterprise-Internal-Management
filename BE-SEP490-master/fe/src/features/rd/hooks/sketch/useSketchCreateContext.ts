import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type SketchCreateContextDomain } from "@/entities/sketch";
import { rdService } from "../../services";

export function useSketchCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SketchCreateContextDomain>({
    queryKey: QUERY_KEYS.rd.sketchCreateContext,

    queryFn: useMock
      ? async () => ({ drafts: [], fabrics: [] })
      : async () => rdService.getSketchCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
