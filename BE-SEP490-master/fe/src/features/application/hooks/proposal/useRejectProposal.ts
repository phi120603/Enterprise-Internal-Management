import { useRejectProposalMutation } from "../mutation/proposal";

type UseRejectProposalParams = {
  id: string;
};

export function useRejectProposal({ id }: UseRejectProposalParams) {
  const mutation = useRejectProposalMutation();

  const rejectProposal = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectProposal,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
