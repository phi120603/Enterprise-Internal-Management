import { useMemo } from "react";
import { mapApiErrorWithFallback, toApiError } from "@/utils";
import { useReviewCommentForm } from "./useReviewCommentForm";

type UseEntityReviewParams = {
  onApprove: (comment: string) => Promise<unknown>;
  onReject: (comment: string) => Promise<unknown>;
  approveLoading: boolean;
  rejectLoading: boolean;
  approveError: unknown;
  rejectError: unknown;
  resetApproveError: () => void;
  resetRejectError: () => void;
  fallbackErrorMessage: string;
  onSuccess: () => Promise<void>;
};

export function useEntityReview({
  onApprove,
  onReject,
  approveLoading,
  rejectLoading,
  approveError,
  rejectError,
  resetApproveError,
  resetRejectError,
  fallbackErrorMessage,
  onSuccess,
}: UseEntityReviewParams) {
  const { comment, formError, reloading, handleApprove, handleReject } =
    useReviewCommentForm({
      onApprove,
      onReject,
      onSuccess,
    });

  const apiError = useMemo(() => {
    const err = approveError ?? rejectError;
    if (!err) return undefined;
    return mapApiErrorWithFallback(toApiError(err), fallbackErrorMessage);
  }, [approveError, rejectError, fallbackErrorMessage]);

  const clearApiError = () => {
    resetApproveError();
    resetRejectError();
  };

  const handleCommentChange = (value: string) => {
    if (apiError) clearApiError();
    comment.onChange(value);
  };

  const handleCommentBlur = () => {
    if (apiError) clearApiError();
    comment.onBlur();
  };

  return {
    comment: comment.value,
    commentError: comment.error,
    formError,
    apiError,
    reloading,
    onCommentChange: handleCommentChange,
    onCommentBlur: handleCommentBlur,
    onApprove: handleApprove,
    onReject: handleReject,
    approveLoading,
    rejectLoading,
  };
}
