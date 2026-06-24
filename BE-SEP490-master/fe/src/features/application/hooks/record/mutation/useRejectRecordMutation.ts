import { useMutation, useQueryClient } from "@tanstack/react-query";
import { recordService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectRecordVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectRecordMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectRecordVariables>({
    mutationFn: ({ id, data }: RejectRecordVariables) =>
      recordService.rejectRecord(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.recordDetail });
      queryClient.invalidateQueries({ queryKey: ak.records });
      queryClient.invalidateQueries({ queryKey: ak.recordCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
