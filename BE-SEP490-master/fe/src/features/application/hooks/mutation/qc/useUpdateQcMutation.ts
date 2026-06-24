import { useMutation, useQueryClient } from "@tanstack/react-query";
import { qcService } from "../../../services";
import {
  type QcFormData,
  mapQcFormDataToUpdateDto,
} from "../../../entities/qc";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateQcParams = {
  id: string;
  data: QcFormData;
};

export function useUpdateQcMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateQcParams>({
    mutationFn: ({ id, data }) =>
      qcService.updateQc(id, mapQcFormDataToUpdateDto(data)),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.application.qcs }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.qcDetail,
        }),
      ]);
    },
  });
}
