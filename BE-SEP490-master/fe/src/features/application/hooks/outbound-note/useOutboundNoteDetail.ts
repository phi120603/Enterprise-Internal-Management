import { useQuery } from "@tanstack/react-query";
import { outboundNoteService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockOutboundNoteDetailResponse,
  mockOutboundNoteBaseDetailApproved,
  type OutboundNoteDetailResponseDomain,
} from "../../entities/outbound-note";

type UseOutboundNoteDetailParams = {
  id: string;
  lookupBy?: "id" | "applicationId";
};

function resolveMockOutboundNoteDetail(
  id: string,
  lookupBy: "id" | "applicationId",
): OutboundNoteDetailResponseDomain {
  const approved = mockOutboundNoteBaseDetailApproved;

  const outboundNote =
    lookupBy === "applicationId"
      ? id === approved.application.id
        ? approved
        : mockOutboundNoteDetailResponse.outboundNote
      : id === approved.id
        ? approved
        : mockOutboundNoteDetailResponse.outboundNote;

  return {
    ...mockOutboundNoteDetailResponse,
    outboundNote,
    needReview: outboundNote.application.canUserApprove === true,
    perms: {
      ...mockOutboundNoteDetailResponse.perms,
      canReview: outboundNote.application.canUserApprove === true,
    },
  };
}

export function useOutboundNoteDetail({
  id,
  lookupBy = "id",
}: UseOutboundNoteDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<OutboundNoteDetailResponseDomain | null>({
    queryKey: [...QUERY_KEYS.application.outboundNoteDetail, { id, lookupBy }],
    queryFn: useMock
      ? async () => resolveMockOutboundNoteDetail(id, lookupBy)
      : async () =>
          lookupBy === "applicationId"
            ? outboundNoteService.getOutboundNoteByApplicationId(id)
            : outboundNoteService.getOutboundNoteById(id),
    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    outboundNote: result.data?.outboundNote ?? null,
    sketch: result.data?.sketch ?? null,
    canViewFabricDetail: result.data?.sketchPerms?.canViewFabricDetail ?? false,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
