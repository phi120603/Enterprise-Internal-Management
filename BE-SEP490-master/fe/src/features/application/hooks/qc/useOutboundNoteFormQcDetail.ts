import { useQuery } from "@tanstack/react-query";
import { qcService } from "@/features/application/services";
import {
  mockQcDetailResponse,
  type QcDetailResponseDomain,
} from "@/features/application/entities/qc";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { DATA_FORM_MODES, type DataFormMode } from "@/types";

type UseOutboundNoteFormQcDetailParams = {
  id: string;
  mode: DataFormMode;
};

export function useOutboundNoteFormQcDetail({
  id,
  mode,
}: UseOutboundNoteFormQcDetailParams) {
  const useMock = APP_CONFIG.features.useMock;
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const queryKey = isUpdateMode
    ? [...QUERY_KEYS.application.updateOutboundNoteFormQcDetail, { id }]
    : [...QUERY_KEYS.application.createOutboundNoteFormQcDetail, { id }];

  const result = useQuery<QcDetailResponseDomain | null>({
    queryKey,
    queryFn: useMock
      ? async () => mockQcDetailResponse
      : async () =>
          isUpdateMode
            ? qcService.getUpdateOutboundNoteFormQcDetail(id)
            : qcService.getCreateOutboundNoteFormQcDetail(id),
    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    qc: result.data?.qc ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
