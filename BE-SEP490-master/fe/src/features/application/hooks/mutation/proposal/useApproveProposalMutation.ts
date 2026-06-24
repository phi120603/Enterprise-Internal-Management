import { useMutation, useQueryClient } from "@tanstack/react-query";
import { proposalService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveProposalVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveProposalMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveProposalVariables>({
    mutationFn: ({ id, data }: ApproveProposalVariables) =>
      proposalService.approveProposal(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.proposalDetail });
      queryClient.invalidateQueries({ queryKey: ak.proposals });
      queryClient.invalidateQueries({ queryKey: ak.proposalExport });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
