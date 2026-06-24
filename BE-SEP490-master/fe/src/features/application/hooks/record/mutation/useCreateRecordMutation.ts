import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recordService } from "../../../services";
import { type RecordFormData } from "../../../entities/record";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type CreateRecordMutationInput = {
  data: RecordFormData;
  file?: File | Blob | null;
};

export function useCreateRecordMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CreateRecordMutationInput>({
    mutationFn: ({ data, file }: CreateRecordMutationInput) =>
      recordService.createRecord(data, file),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.records,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.recordExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.recordCreateContext,
        }),
      ]);
    },
  });
}
