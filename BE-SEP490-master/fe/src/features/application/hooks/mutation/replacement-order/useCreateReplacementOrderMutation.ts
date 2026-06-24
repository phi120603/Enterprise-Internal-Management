import { useMutation, useQueryClient } from "@tanstack/react-query";
import { replacementOrderService } from "../../../services";
import {
  type ReplacementOrderFormData,
  mapReplacementOrderFormDataToCreateDto,
} from "../../../entities/replacement-order";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateReplacementOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, ReplacementOrderFormData>({
    mutationFn: (data: ReplacementOrderFormData) =>
      replacementOrderService.createReplacementOrder(
        mapReplacementOrderFormDataToCreateDto(data),
      ),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.replacementOrders,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.replacementOrderCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.replacementOrderUpdateContext,
        }),
      ]);
    },
  });
}
