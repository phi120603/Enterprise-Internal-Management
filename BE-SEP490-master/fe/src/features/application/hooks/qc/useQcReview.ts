import { useApproveQc } from "./useApproveQc";
import { useRejectQc } from "./useRejectQc";
import { useEntityReview } from "../review";

type UseQcReviewParams = {
  qcId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useQcReview({
  qcId,
  fallbackErrorMessage,
  onSuccess,
}: UseQcReviewParams) {
  const {
    approveQc,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveQc({ id: qcId });

  const {
    rejectQc,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectQc({ id: qcId });

  return useEntityReview({
    onApprove: approveQc,
    onReject: rejectQc,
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
