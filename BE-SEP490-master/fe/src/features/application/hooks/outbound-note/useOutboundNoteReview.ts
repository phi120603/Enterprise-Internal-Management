import { useApproveOutboundNote } from "./useApproveOutboundNote";
import { useRejectOutboundNote } from "./useRejectOutboundNote";
import { useEntityReview } from "../review";

type UseOutboundNoteReviewParams = {
  outboundNoteId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useOutboundNoteReview({
  outboundNoteId,
  fallbackErrorMessage,
  onSuccess,
}: UseOutboundNoteReviewParams) {
  const {
    approveOutboundNote,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveOutboundNote({ id: outboundNoteId });

  const {
    rejectOutboundNote,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectOutboundNote({ id: outboundNoteId });

  return useEntityReview({
    onApprove: approveOutboundNote,
    onReject: rejectOutboundNote,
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
