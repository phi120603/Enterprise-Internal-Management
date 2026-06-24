import { useMutation, useQueryClient } from "@tanstack/react-query";
import { proposalService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectProposalVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectProposalMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectProposalVariables>({
    mutationFn: ({ id, data }: RejectProposalVariables) =>
      proposalService.rejectProposal(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.proposalDetail });
      queryClient.invalidateQueries({ queryKey: ak.proposals });
      queryClient.invalidateQueries({ queryKey: ak.proposalExport });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
