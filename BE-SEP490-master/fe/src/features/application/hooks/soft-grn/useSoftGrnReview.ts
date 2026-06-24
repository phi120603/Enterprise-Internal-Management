import { useApproveSoftGrn } from "./useApproveSoftGrn";
import { useRejectSoftGrn } from "./useRejectSoftGrn";
import { useEntityReview } from "../review";

type UseSoftGrnReviewParams = {
  softGrnId: string;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useSoftGrnReview({
  softGrnId,
  fallbackErrorMessage,
  onSuccess,
}: UseSoftGrnReviewParams) {
  const {
    approveSoftGrn,
    loading: approveLoading,
    error: approveError,
    reset: resetApproveError,
  } = useApproveSoftGrn({ id: softGrnId });

  const {
    rejectSoftGrn,
    loading: rejectLoading,
    error: rejectError,
    reset: resetRejectError,
  } = useRejectSoftGrn({ id: softGrnId });

  return useEntityReview({
    onApprove: approveSoftGrn,
    onReject: rejectSoftGrn,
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
