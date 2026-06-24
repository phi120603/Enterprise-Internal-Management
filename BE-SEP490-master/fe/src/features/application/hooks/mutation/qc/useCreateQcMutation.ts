import { useMutation, useQueryClient } from "@tanstack/react-query";
import { qcService } from "../../../services";
import {
  type QcFormData,
  mapQcFormDataToCreateDto,
} from "../../../entities/qc";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateQcMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, QcFormData>({
    mutationFn: (data: QcFormData) =>
      qcService.createQc(mapQcFormDataToCreateDto(data)),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcs,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcUpdateContext,
        }),
      ]);
    },
  });
}
