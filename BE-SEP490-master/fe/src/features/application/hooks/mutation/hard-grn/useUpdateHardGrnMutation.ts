import { useMutation, useQueryClient } from "@tanstack/react-query";
import { hardGrnService } from "../../../services";
import {
  type HardGrnFormData,
  mapHardGrnFormDataToUpdateDto,
} from "../../../entities/hard-grn";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateHardGrnParams = {
  id: string;
  data: HardGrnFormData;
};

export function useUpdateHardGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateHardGrnParams>({
    mutationFn: ({ id, data }) =>
      hardGrnService.updateHardGrn(id, mapHardGrnFormDataToUpdateDto(data)),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.hardGrns,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.hardGrnCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.hardGrnUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.hardGrnDetail,
        }),
      ]);
    },
  });
}
