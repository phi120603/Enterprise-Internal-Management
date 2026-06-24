import { useApproveHardGrn } from "./useApproveHardGrn";
import { useRejectHardGrn } from "./useRejectHardGrn";
import { useEntityReview } from "../review";

type UseHardGrnReviewParams = {
  hardGrnId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useHardGrnReview({
  hardGrnId,
  fallbackErrorMessage,
  onSuccess,
}: UseHardGrnReviewParams) {
  const {
    approveHardGrn,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveHardGrn({ id: hardGrnId });

  const {
    rejectHardGrn,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectHardGrn({ id: hardGrnId });

  return useEntityReview({
    onApprove: approveHardGrn,
    onReject: rejectHardGrn,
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
