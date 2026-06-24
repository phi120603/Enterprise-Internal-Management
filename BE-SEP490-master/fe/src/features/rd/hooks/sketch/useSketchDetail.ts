import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockSketchDetail,
  type SketchDetailResponseDomain,
} from "@/entities/sketch";

type UseSketchParams = {
  id: string;
};

export function useSketchDetail({ id }: UseSketchParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SketchDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.rd.sketchDetail, { id }],

    queryFn: useMock
      ? async () => ({
          sketch: mockSketchDetail,
          perms: {
            canUpdateSketch: false,
            canCreateSketch: false,
            canViewFabricDetail: false,
          },
        })
      : async () => rdService.getSketchById(id),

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
