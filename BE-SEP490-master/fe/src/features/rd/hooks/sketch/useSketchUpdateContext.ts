import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockSketchDetail,
  type SketchUpdateContextDomain,
} from "@/entities/sketch";
import { rdService } from "../../services";

type UseSketchUpdateContextParams = {
  id: string;
};

export function useSketchUpdateContext({ id }: UseSketchUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SketchUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.rd.sketchUpdateContext, { id }],

    queryFn: useMock
      ? async () => ({ sketch: mockSketchDetail, fabrics: [] })
      : async () => rdService.getSketchUpdateContext(id),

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
