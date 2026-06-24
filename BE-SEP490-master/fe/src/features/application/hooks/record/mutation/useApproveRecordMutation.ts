import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recordService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveRecordVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveRecordMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveRecordVariables>({
    mutationFn: ({ id, data }: ApproveRecordVariables) =>
      recordService.approveRecord(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.recordDetail });
      queryClient.invalidateQueries({ queryKey: ak.records });
      queryClient.invalidateQueries({ queryKey: ak.recordCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
