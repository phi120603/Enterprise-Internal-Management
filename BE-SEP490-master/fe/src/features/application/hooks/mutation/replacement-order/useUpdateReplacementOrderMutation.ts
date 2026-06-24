import { useMutation, useQueryClient } from "@tanstack/react-query";
import { replacementOrderService } from "../../../services";
import {
  type ReplacementOrderFormData,
  mapReplacementOrderFormDataToUpdateDto,
} from "../../../entities/replacement-order";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateReplacementOrderParams = {
  id: string;
  data: ReplacementOrderFormData;
};

export function useUpdateReplacementOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateReplacementOrderParams>({
    mutationFn: ({ id, data }) =>
      replacementOrderService.updateReplacementOrder(
        id,
        mapReplacementOrderFormDataToUpdateDto(data),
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
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.replacementOrderDetail,
        }),
      ]);
    },
  });
}
