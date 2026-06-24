import { useMutation, useQueryClient } from "@tanstack/react-query";
import { hardGrnService } from "../../../services";
import {
  type HardGrnFormData,
  mapHardGrnFormDataToCreateDto,
} from "../../../entities/hard-grn";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateHardGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, HardGrnFormData>({
    mutationFn: (data: HardGrnFormData) =>
      hardGrnService.createHardGrn(mapHardGrnFormDataToCreateDto(data)),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.application.hardGrns,
      });
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.application.hardGrnCreateContext,
      });
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.application.hardGrnUpdateContext,
      });
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.application.hardGrnDetail,
      });
    },
  });
}
