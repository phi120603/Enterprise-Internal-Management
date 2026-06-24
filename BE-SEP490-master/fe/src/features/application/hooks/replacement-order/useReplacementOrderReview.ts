import { useApproveReplacementOrder } from "./useApproveReplacementOrder";
import { useRejectReplacementOrder } from "./useRejectReplacementOrder";
import { useEntityReview } from "../review";

type UseReplacementOrderReviewParams = {
  replacementOrderId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useReplacementOrderReview({
  replacementOrderId,
  fallbackErrorMessage,
  onSuccess,
}: UseReplacementOrderReviewParams) {
  const {
    approveReplacementOrder,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveReplacementOrder({ id: replacementOrderId });

  const {
    rejectReplacementOrder,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectReplacementOrder({ id: replacementOrderId });

  return useEntityReview({
    onApprove: approveReplacementOrder,
    onReject: rejectReplacementOrder,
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
