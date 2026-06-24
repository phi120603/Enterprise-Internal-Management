import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type DraftFormData } from "@/entities/draft";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateDraftVariables = {
  id: string;
  data: DraftFormData;
  file?: File | Blob | null;
};

export function useUpdateDraftMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateDraftVariables>({
    mutationFn: ({ id, data, file }: UpdateDraftVariables) =>
      rdService.updateDraft(id, data, file),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.drafts }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.draftExport }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.draftCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.draftUpdateContext,
        }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.collections }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.collectionDetail,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.rd.draftDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
