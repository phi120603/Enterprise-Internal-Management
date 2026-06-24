import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type DraftBulkCreateDto } from "@/entities/draft";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useBulkCreateDraftMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, DraftBulkCreateDto>({
    mutationFn: (data: DraftBulkCreateDto) => rdService.bulkCreateDraft(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.drafts }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.draftExport }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.collections }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionDetail,
        }),
      ]);
    },
  });
}
