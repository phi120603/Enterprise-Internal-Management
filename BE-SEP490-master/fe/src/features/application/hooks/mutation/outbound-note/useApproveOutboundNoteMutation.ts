import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outboundNoteService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveOutboundNoteVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveOutboundNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveOutboundNoteVariables>({
    mutationFn: ({ id, data }: ApproveOutboundNoteVariables) =>
      outboundNoteService.approveOutboundNote(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.outboundNoteDetail });
      queryClient.invalidateQueries({ queryKey: ak.outboundNotes });
      queryClient.invalidateQueries({ queryKey: ak.outboundNoteCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.outboundNoteUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
