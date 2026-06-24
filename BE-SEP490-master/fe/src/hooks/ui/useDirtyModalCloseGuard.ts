import { useState } from "react";
import { useGlobalModal } from "@/app/providers";
import { MESSAGES } from "@/data/constants/messages";
import { useBeforeUnloadWarning } from "./useBeforeUnloadWarning";

type UseDirtyModalCloseGuardOptions = {
  open: boolean;
  onClose: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  onBeforeClose?: () => void;
};

export function useDirtyModalCloseGuard({
  open,
  onClose,
  onDirtyChange,
  onBeforeClose,
}: UseDirtyModalCloseGuardOptions) {
  const [isDirty, setIsDirty] = useState(false);
  const { openConfirmModalAsync } = useGlobalModal();

  useBeforeUnloadWarning({
    when: () => open && isDirty,
  });

  function handleDirtyChange(dirty: boolean) {
    setIsDirty(dirty);
    onDirtyChange?.(dirty);
  }

  function resetDirty() {
    handleDirtyChange(false);
  }

  async function handleRequestClose() {
    if (isDirty) {
      const confirmed = await openConfirmModalAsync({
        title: MESSAGES.navigation.leaveWarningTitle,
        message: MESSAGES.navigation.leaveWarningMessage,
        confirmLabel: MESSAGES.navigation.leaveAction,
        cancelLabel: MESSAGES.system.cancel,
      });

      if (!confirmed) {
        return;
      }
    }

    onBeforeClose?.();
    resetDirty();
    onClose();
  }

  return {
    isDirty,
    handleDirtyChange,
    resetDirty,
    handleRequestClose,
  };
}
