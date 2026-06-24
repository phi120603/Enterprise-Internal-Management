import { useApproveProposalMutation } from "../mutation/proposal";

type UseApproveProposalParams = {
  id: string;
};

export function useApproveProposal({ id }: UseApproveProposalParams) {
  const mutation = useApproveProposalMutation();

  const approveProposal = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveProposal,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
