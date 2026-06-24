import { useMutation, useQueryClient } from "@tanstack/react-query";
import { outboundNoteService } from "../../../services";
import { type OutboundNoteFormData } from "../../../entities/outbound-note";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateOutboundNoteMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, OutboundNoteFormData>({
    mutationFn: (data: OutboundNoteFormData) =>
      outboundNoteService.createOutboundNote(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.outboundNotes,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.outboundNoteCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.outboundNoteUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.outboundNoteDetail,
        }),
      ]);
    },
  });
}
