import { useQuery } from "@tanstack/react-query";
import { hardGrnService } from "@/features/application/services";
import {
  mockHardGrnDetailResponse,
  type HardGrnDetailResponseDomain,
} from "@/features/application/entities/hard-grn";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { DATA_FORM_MODES, type DataFormMode } from "@/types";

type UseOutboundNoteFormHardGrnDetailParams = {
  id: string;
  mode: DataFormMode;
};

export function useOutboundNoteFormHardGrnDetail({
  id,
  mode,
}: UseOutboundNoteFormHardGrnDetailParams) {
  const useMock = APP_CONFIG.features.useMock;
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const queryKey = isUpdateMode
    ? [...QUERY_KEYS.application.updateOutboundNoteFormHardGrnDetail, { id }]
    : [...QUERY_KEYS.application.createOutboundNoteFormHardGrnDetail, { id }];

  const result = useQuery<HardGrnDetailResponseDomain | null>({
    queryKey,
    queryFn: useMock
      ? async () => mockHardGrnDetailResponse
      : async () =>
          isUpdateMode
            ? hardGrnService.getUpdateOutboundNoteFormHardGrnDetail(id)
            : hardGrnService.getOutboundNoteFormHardGrnDetail(id),
    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    hardGrn: result.data?.hardGrn ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
