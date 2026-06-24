import { useState } from "react";
import { useGlobalModal } from "@/app/providers";
import { Toast } from "@/lib/toast";
import { useFormError } from "@/hooks/form";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { validateComment } from "../../utils";
import { useReviewCommentFields } from "./useReviewCommentFields";

type UseReviewCommentFormParams = {
  onApprove: (comment: string) => Promise<unknown>;
  onReject: (comment: string) => Promise<unknown>;
  onSuccess: () => Promise<void>;
  approveSuccessMessage?: string;
  rejectSuccessMessage?: string;
};

export function useReviewCommentForm({
  onApprove,
  onReject,
  onSuccess,
  approveSuccessMessage,
  rejectSuccessMessage,
}: UseReviewCommentFormParams) {
  const { openConfirmModalAsync, openDestructiveConfirmModalAsync } =
    useGlobalModal();
  // Kept for backwards-compatible API shape; review actions now avoid full-page refresh.
  void onSuccess;
  const { comment, markAllTouched, reset } = useReviewCommentFields();
  const { formError, clear: clearFormError } = useFormError();
  const [reloading, setReloading] = useState(false);

  const runAction = async (
    action: (comment: string) => Promise<unknown>,
    toastMessage: string,
  ): Promise<boolean> => {
    markAllTouched();
    clearFormError();

    if (validateComment(comment.value)) return false;

    try {
      await action(comment.value);
      Toast.success(toastMessage);
      setReloading(false);
      return true;
    } catch {
      // API errors are handled separately at page level (SketchForm pattern).
      setReloading(false);
      return false;
    }
  };

  const APP = LOCALE_KEYS.application;
  const PRO = LOCALE_KEYS.application.proposal;
  const approveToast =
    approveSuccessMessage ?? translateKey(PRO.toasts.approveSuccess);
  const rejectToast =
    rejectSuccessMessage ?? translateKey(PRO.toasts.rejectSuccess);

  const handleApprove = async (): Promise<void> => {
    const confirmed = await openConfirmModalAsync({
      title: translateKey(APP.messages.approveConfirmTitle),
      message: translateKey(APP.messages.approveConfirm),
      confirmLabel: translateKey(APP.labels.approveAction),
    });

    if (!confirmed) {
      return;
    }

    await runAction(onApprove, approveToast);
  };

  const handleReject = async (): Promise<void> => {
    const confirmed = await openDestructiveConfirmModalAsync({
      title: translateKey(APP.messages.rejectConfirmTitle),
      message: translateKey(APP.messages.rejectConfirm),
      confirmLabel: translateKey(APP.labels.rejectAction),
    });

    if (!confirmed) {
      return;
    }

    await runAction(onReject, rejectToast);
  };

  return {
    comment,
    formError,
    reloading,
    handleApprove,
    handleReject,
    reset,
  };
}
