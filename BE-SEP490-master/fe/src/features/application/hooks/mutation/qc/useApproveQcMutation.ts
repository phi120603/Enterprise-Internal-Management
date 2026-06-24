import { useMutation, useQueryClient } from "@tanstack/react-query";
import { qcService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveQcVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveQcMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveQcVariables>({
    mutationFn: ({ id, data }: ApproveQcVariables) =>
      qcService.approveQc(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      const ik = QUERY_KEYS.inventory;
      queryClient.invalidateQueries({ queryKey: ak.qcDetail });
      queryClient.invalidateQueries({ queryKey: ak.qcs });
      queryClient.invalidateQueries({ queryKey: ak.qcCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.qcUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
      queryClient.invalidateQueries({ queryKey: ik.items });
    },
  });
}
