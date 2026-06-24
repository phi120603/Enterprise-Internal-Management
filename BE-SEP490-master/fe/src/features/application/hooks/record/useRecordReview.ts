import { useApproveRecord } from "./useApproveRecord";
import { useRejectRecord } from "./useRejectRecord";
import { useEntityReview } from "../review";

type UseRecordReviewParams = {
  recordId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useRecordReview({
  recordId,
  fallbackErrorMessage,
  onSuccess,
}: UseRecordReviewParams) {
  const {
    approveRecord,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveRecord({ id: recordId });

  const {
    rejectRecord,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectRecord({ id: recordId });

  return useEntityReview({
    onApprove: approveRecord,
    onReject: rejectRecord,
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
