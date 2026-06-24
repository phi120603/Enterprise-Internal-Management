import { useQuery } from "@tanstack/react-query";
import { rdService } from "@/features/rd/services";
import {
  mockSketchDetail,
  type SketchDetailResponseDomain,
} from "@/entities/sketch";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { DATA_FORM_MODES, type DataFormMode } from "@/types";

type UseOutboundNoteFormSketchDetailParams = {
  id: string;
  mode: DataFormMode;
};

export function useOutboundNoteFormSketchDetail({
  id,
  mode,
}: UseOutboundNoteFormSketchDetailParams) {
  const useMock = APP_CONFIG.features.useMock;
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const queryKey = isUpdateMode
    ? [...QUERY_KEYS.application.updateOutboundNoteFormSketchDetail, { id }]
    : [...QUERY_KEYS.application.createOutboundNoteFormSketchDetail, { id }];

  const result = useQuery<SketchDetailResponseDomain>({
    queryKey,
    queryFn: useMock
      ? async () => ({
          sketch: mockSketchDetail,
          perms: {
            canUpdateSketch: false,
            canCreateSketch: false,
            canViewFabricDetail: false,
          },
        })
      : async () =>
          isUpdateMode
            ? rdService.getUpdateOutboundNoteFormSketchDetail(id)
            : rdService.getOutboundNoteFormSketchDetail(id),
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
