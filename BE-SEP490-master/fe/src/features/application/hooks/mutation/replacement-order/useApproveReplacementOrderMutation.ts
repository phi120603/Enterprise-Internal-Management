import { useMutation, useQueryClient } from "@tanstack/react-query";
import { replacementOrderService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveReplacementOrderVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveReplacementOrderMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveReplacementOrderVariables>({
    mutationFn: ({ id, data }: ApproveReplacementOrderVariables) =>
      replacementOrderService.approveReplacementOrder(id, data),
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
