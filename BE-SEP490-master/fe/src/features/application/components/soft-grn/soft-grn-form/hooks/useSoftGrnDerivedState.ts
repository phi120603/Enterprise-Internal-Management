import { useMemo } from "react";
import { type ItemCategory } from "@/entities/item";
import {
  type SoftGrnFormData,
  type SoftGrnCreateContextRecordDomain,
  type SoftGrnCreateContextReplacementOrderDomain,
} from "@/features/application/entities/soft-grn";
import { type ReplacementOrderBaseDetailDomain } from "@/features/application/entities/replacement-order";

type UseSoftGrnDerivedStateParams = {
  form: SoftGrnFormData;
  records: SoftGrnCreateContextRecordDomain[];
  replacementOrders: SoftGrnCreateContextReplacementOrderDomain[];
  replacementOrderDetail: ReplacementOrderBaseDetailDomain | null;
  lockedItemCategory: ItemCategory;
};

export function useSoftGrnDerivedState({
  form,
  records,
  replacementOrders,
  replacementOrderDetail,
  lockedItemCategory,
}: UseSoftGrnDerivedStateParams) {
  const approvedRecords = useMemo(() => records, [records]);

  const recordOptions = useMemo(
    () =>
      approvedRecords.map((record) => ({
        value: record.id,
        label: record.title,
      })),
    [approvedRecords],
  );

  const linkedRecordOption = useMemo(() => {
    if (!replacementOrderDetail || !form.replacementOrderId) {
      return null;
    }

    const linkedRecord = replacementOrderDetail.qc.softGrn.record;
    return { value: linkedRecord.id, label: linkedRecord.title };
  }, [form.replacementOrderId, replacementOrderDetail]);

  const availableRecordOptions = useMemo(() => {
    if (!linkedRecordOption) {
      return recordOptions;
    }

    const exists = recordOptions.some(
      (option) => option.value === linkedRecordOption.value,
    );

    if (exists) {
      return recordOptions;
    }

    return [linkedRecordOption, ...recordOptions];
  }, [linkedRecordOption, recordOptions]);

  const selectedRecord =
    availableRecordOptions.find((option) => option.value === form.recordId) ??
    null;

  const approvedReplacementOrders = useMemo(
    () => replacementOrders,
    [replacementOrders],
  );

  const replacementOrderOptions = useMemo(
    () =>
      approvedReplacementOrders.map((replacementOrder) => ({
        value: replacementOrder.id,
        label: replacementOrder.title,
      })),
    [approvedReplacementOrders],
  );

  const selectedReplacementOrder =
    replacementOrderOptions.find(
      (option) => option.value === form.replacementOrderId,
    ) ?? null;

  const primarySource: "record" | "replacementOrder" | null =
    form.replacementOrderId
      ? "replacementOrder"
      : form.recordId
        ? "record"
        : null;

  const shouldShowRecordSelect = primarySource !== "replacementOrder";
  const shouldShowReplacementOrderSelect = primarySource !== "record";
  const shouldShowRecordClearButton = primarySource === "record";
  const shouldShowReplacementOrderClearButton =
    primarySource === "replacementOrder";
  const hasSourceSelection = Boolean(form.recordId || form.replacementOrderId);
  const isReplacementOrderSource = Boolean(form.replacementOrderId);
  const isRecordSource = Boolean(form.recordId && !form.replacementOrderId);

  const currentItemCategory =
    form.items[0]?.itemCategory ??
    replacementOrderDetail?.qc.softGrn.record.itemCategory ??
    lockedItemCategory;

  const importedTotalAmount = useMemo(
    () =>
      form.items.reduce(
        (sum, item) => sum + item.unitPrice * item.importedQuantity,
        0,
      ),
    [form.items],
  );

  return {
    approvedRecords,
    availableRecordOptions,
    selectedRecord,
    replacementOrderOptions,
    selectedReplacementOrder,
    primarySource,
    shouldShowRecordSelect,
    shouldShowReplacementOrderSelect,
    shouldShowRecordClearButton,
    shouldShowReplacementOrderClearButton,
    hasSourceSelection,
    isReplacementOrderSource,
    isRecordSource,
    currentItemCategory,
    importedTotalAmount,
  };
}
