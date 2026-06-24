import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outboundNoteService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectOutboundNoteVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectOutboundNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectOutboundNoteVariables>({
    mutationFn: ({ id, data }: RejectOutboundNoteVariables) =>
      outboundNoteService.rejectOutboundNote(id, data),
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
