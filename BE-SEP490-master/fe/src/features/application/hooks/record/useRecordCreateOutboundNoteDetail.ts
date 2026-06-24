import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { APP_CONFIG } from "@/data/config/app.config";
import { type SketchDetailDomain } from "@/entities/sketch";
import { recordService } from "../../services";

export function useRecordCreateOutboundNoteDetail(
  outboundNoteId: string | null,
) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery({
    queryKey: [
      ...QUERY_KEYS.application.recordCreateOutboundNoteDetail,
      outboundNoteId,
    ],
    queryFn: useMock
      ? async (): Promise<SketchDetailDomain | null> => null
      : async () => {
          const res = await recordService.getCreateRecordOutboundNoteDetail(
            outboundNoteId!,
          );
          return res.sketch;
        },
    enabled: outboundNoteId !== null,
  });

  return {
    sketch: result.data ?? null,
    loading: result.isPending && outboundNoteId !== null,
  };
}
