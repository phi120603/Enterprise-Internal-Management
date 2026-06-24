import { MESSAGES } from "@/data/constants/messages";
import { type ItemCategory } from "@/entities/item";
import {
  type SoftGrnCreateContextRecordDomain,
  type SoftGrnItemFormData,
} from "@/features/application/entities/soft-grn";
import { type SelectOption } from "@/components/composite/select-field/SelectField";

type SoftGrnPrimarySource = "record" | "replacementOrder" | null;

type UseSoftGrnSourceSelectionParams = {
  hasUnsavedChanges: boolean;
  apiError?: string;
  primarySource: SoftGrnPrimarySource;
  formReplacementOrderId?: string;
  approvedRecords: SoftGrnCreateContextRecordDomain[];
  onClearApiError?: () => void;
  openConfirmModalAsync: (params: {
    title: string;
    message: string;
    confirmLabel: string;
    cancelLabel: string;
  }) => Promise<boolean>;
  setReplacementOrderId: (
    replacementOrderId: string,
    options?: { skipValidation?: boolean },
  ) => void;
  setRecordId: (
    recordId: string,
    nextItemCategory?: ItemCategory,
    options?: { skipValidation?: boolean },
  ) => void;
  setItems: (items: SoftGrnItemFormData[]) => void;
  handleRecordSelect: (
    record: { id: string; itemCategory?: ItemCategory } | null,
    options?: { skipDiscardConfirm?: boolean },
  ) => Promise<void>;
};

export function useSoftGrnSourceSelection({
  hasUnsavedChanges,
  apiError,
  primarySource,
  formReplacementOrderId,
  approvedRecords,
  onClearApiError,
  openConfirmModalAsync,
  setReplacementOrderId,
  setRecordId,
  setItems,
  handleRecordSelect,
}: UseSoftGrnSourceSelectionParams) {
  async function openLeaveConfirmModal() {
    return openConfirmModalAsync({
      title: MESSAGES.navigation.leaveWarningTitle,
      message: MESSAGES.navigation.leaveWarningMessage,
      confirmLabel: MESSAGES.navigation.leaveAction,
      cancelLabel: MESSAGES.system.cancel,
    });
  }

  async function confirmSourceSwitch(
    nextSource: "record" | "replacementOrder",
  ) {
    if (!hasUnsavedChanges) {
      return true;
    }

    if (!primarySource || primarySource === nextSource) {
      return true;
    }

    return openLeaveConfirmModal();
  }

  async function handleRecordSelectChange(option: SelectOption<string> | null) {
    if (apiError) {
      onClearApiError?.();
    }

    if (option && primarySource === "replacementOrder") {
      const confirmed = await confirmSourceSwitch("record");
      if (!confirmed) {
        return;
      }
    }

    // Sources are mutually exclusive: selecting a record clears replacement order.
    if (formReplacementOrderId) {
      setReplacementOrderId("", { skipValidation: true });
    }

    if (!option) {
      await handleRecordSelect(null);
      return;
    }

    const found =
      approvedRecords.find((record) => record.id === option.value) ?? null;
    await handleRecordSelect(found, {
      skipDiscardConfirm: primarySource === "replacementOrder",
    });
  }

  async function handleReplacementOrderChange(
    option: SelectOption<string> | null,
  ) {
    if (apiError) {
      onClearApiError?.();
    }

    const replacementOrderId = option?.value ?? "";

    if (replacementOrderId && primarySource === "record") {
      const confirmed = await confirmSourceSwitch("replacementOrder");
      if (!confirmed) {
        return;
      }
    }

    if (!replacementOrderId) {
      setRecordId("", undefined, { skipValidation: true });
    }

    setReplacementOrderId(replacementOrderId, {
      skipValidation: !replacementOrderId,
    });
  }

  async function handleClearRecordSelection() {
    const confirmed = await openLeaveConfirmModal();
    if (!confirmed) {
      return;
    }

    if (apiError) {
      onClearApiError?.();
    }

    setRecordId("", undefined, { skipValidation: true });
    setItems([]);
  }

  async function handleClearReplacementOrderSelection() {
    const confirmed = await openLeaveConfirmModal();
    if (!confirmed) {
      return;
    }

    if (apiError) {
      onClearApiError?.();
    }

    setReplacementOrderId("", { skipValidation: true });
    setRecordId("", undefined, { skipValidation: true });
    setItems([]);
  }

  return {
    handleRecordSelectChange,
    handleReplacementOrderChange,
    handleClearRecordSelection,
    handleClearReplacementOrderSelection,
  };
}
