import { useApproveProposal } from "./useApproveProposal";
import { useRejectProposal } from "./useRejectProposal";
import { useEntityReview } from "../review";

type UseProposalReviewParams = {
  proposalId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useProposalReview({
  proposalId,
  fallbackErrorMessage,
  onSuccess,
}: UseProposalReviewParams) {
  const {
    approveProposal,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveProposal({ id: proposalId });

  const {
    rejectProposal,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectProposal({ id: proposalId });

  return useEntityReview({
    onApprove: approveProposal,
    onReject: rejectProposal,
    approveLoading,
    rejectLoading,
    approveError,
    rejectError,
    resetApproveError,
    resetRejectError,
    fallbackErrorMessage,
    onSuccess,
  });
}
