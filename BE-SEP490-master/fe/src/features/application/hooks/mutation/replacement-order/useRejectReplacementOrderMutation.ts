import { useMutation, useQueryClient } from "@tanstack/react-query";
import { replacementOrderService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectReplacementOrderVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectReplacementOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectReplacementOrderVariables>({
    mutationFn: ({ id, data }: RejectReplacementOrderVariables) =>
      replacementOrderService.rejectReplacementOrder(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.replacementOrderDetail });
      queryClient.invalidateQueries({ queryKey: ak.replacementOrders });
      queryClient.invalidateQueries({
        queryKey: ak.replacementOrderCreateContext,
      });
      queryClient.invalidateQueries({
        queryKey: ak.replacementOrderUpdateContext,
      });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
