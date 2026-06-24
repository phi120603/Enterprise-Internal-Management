import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockSketchDetail,
  type SketchDetailPermsDomain,
  type SketchDetailDomain,
} from "@/entities/sketch";
import { recordService } from "../../services";

type UseRecordCreateSketchDetailParams = {
  sketchId: string;
};

const MOCK_PERMS: SketchDetailPermsDomain = {
  canCreateSketch: false,
  canUpdateSketch: false,
  canViewFabricDetail: false,
};

export function useRecordCreateSketchDetail({
  sketchId,
}: UseRecordCreateSketchDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery({
    queryKey: [
      ...QUERY_KEYS.application.recordCreateSketchDetail,
      { sketchId },
    ],
    queryFn: useMock
      ? async () => ({ sketch: mockSketchDetail, perms: MOCK_PERMS })
      : async () => recordService.getCreateRecordSketchDetail(sketchId),
    enabled: !!sketchId,
  });

  return {
    sketch: (result.data?.sketch ?? null) as SketchDetailDomain | null,
    sketchPerms: (result.data?.perms ?? null) as SketchDetailPermsDomain | null,
    loading: result.isPending && !!sketchId,
    fetching: result.isFetching,
    error: result.error,
  };
}
