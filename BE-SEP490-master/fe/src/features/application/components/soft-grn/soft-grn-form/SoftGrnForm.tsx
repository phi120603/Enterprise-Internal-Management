import { useEffect, useMemo, useRef, useState } from "react";
import { useGlobalModal } from "@/app/providers";
import {
  type SoftGrnFormData,
  type SoftGrnCreateContextRecordDomain,
  type SoftGrnCreateContextReplacementOrderDomain,
  type SoftGrnCreateContextWarehouseDomain,
} from "@/features/application/entities/soft-grn";
import { type ItemTableDomain, isItemProductCategory } from "@/entities/item";
import { useSoftGrnForm } from "@/features/application/hooks/soft-grn";
import { useRecordDetail } from "@/features/application/hooks/record";
import { type DataFormProps } from "@/types";
import { buildSketchFabricList } from "@/features/rd/utils";
import { translateKeyWithParams } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatVnd } from "@/utils/currency.util";
import { useReplacementOrderDetail } from "@/features/application/hooks/replacement-order";
import { type RecordDetailDomain } from "@/features/application/entities/record";
import { type ReplacementOrderBaseDetailDomain } from "@/features/application/entities/replacement-order";
import { type SketchDetailResponseDomain } from "@/entities/sketch";
import { SoftGrnFormView } from "./soft-grn-form-view";
import {
  useSoftGrnDerivedState,
  useSoftGrnDisplayErrorFocus,
  useSoftGrnReplacementOrderSync,
  useSoftGrnSourceSelection,
} from "./hooks";
import { useSoftGrnCreateSketchDetail } from "@/features/application/hooks/soft-grn";

type SoftGrnFormProps = DataFormProps<SoftGrnFormData>;

type SoftGrnFormExtraProps = {
  onDirtyChange?: (isDirty: boolean) => void;
  records?: SoftGrnCreateContextRecordDomain[];
  replacementOrders?: SoftGrnCreateContextReplacementOrderDomain[];
  materialWarehouses?: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses?: SoftGrnCreateContextWarehouseDomain[];
  materials?: ItemTableDomain[];
  products?: ItemTableDomain[];
  contextLoading?: boolean;
  recordDetailOverride?: RecordDetailDomain | null;
  replacementOrderDetailOverride?: ReplacementOrderBaseDetailDomain | null;
  sketchDetailResponseOverride?: SketchDetailResponseDomain | null;
  disableSourceFetching?: boolean;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
};

const GRN = LOCALE_KEYS.application.softGrn;

export function SoftGrnForm({
  mode,
  initialValues,
  onSubmit,
  pending = false,
  apiError,
  onClearApiError,
  onDirtyChange,
  records = [],
  replacementOrders = [],
  materialWarehouses = [],
  productWarehouses = [],
  materials = [],
  products = [],
  contextLoading = false,
  recordDetailOverride = null,
  replacementOrderDetailOverride = null,
  sketchDetailResponseOverride = null,
  disableSourceFetching = false,
  sketchFabricDetailState,
}: SoftGrnFormProps & SoftGrnFormExtraProps) {
  const recordSketchIdRef = useRef<string | undefined>(undefined);
  const appliedReplacementOrderRef = useRef<string | undefined>(undefined);
  const displayErrorRef = useRef<HTMLDivElement | null>(null);
  const previousDisplayErrorRef = useRef<string | undefined>(undefined);
  const [submitValidationError, setSubmitValidationError] = useState<string>();
  const { openConfirmModalAsync } = useGlobalModal();

  const {
    form,
    errors,
    touched,
    formError,
    lockedItemCategory,
    itemErrors,
    itemTouched,
    handleChange,
    handleBlur,
    setRecordId,
    setReplacementOrderId,
    handleRecordSelect,
    setItems,
    addItem,
    removeItem,
    updateItem,
    enterItemCreateMode,
    handleItemSelect,
    resetItem,
    handleItemFieldChange,
    handleItemBlur,
    handleSubmit,
    isDirty,
    setLockedItemCategory,
  } = useSoftGrnForm({
    initialValues,
    onSubmit: handleFormSubmit,
  });

  const {
    replacementOrder: fetchedReplacementOrderDetail,
    loading: replacementOrderDetailLoading,
  } = useReplacementOrderDetail({
    id: disableSourceFetching
      ? undefined
      : form.replacementOrderId || undefined,
  });

  const { record: fetchedRecordDetail } = useRecordDetail(
    disableSourceFetching ? undefined : form.recordId || undefined,
  );

  const replacementOrderDetail = disableSourceFetching
    ? replacementOrderDetailOverride
    : fetchedReplacementOrderDetail;
  const recordDetail = disableSourceFetching
    ? recordDetailOverride
    : fetchedRecordDetail;

  useEffect(() => {
    if (!recordDetail?.itemCategory) return;

    setLockedItemCategory(recordDetail.itemCategory);
  }, [recordDetail?.itemCategory, setLockedItemCategory]);

  const sketchId = recordDetail?.technicalSketch.id;
  recordSketchIdRef.current = sketchId;
  const { sketch: fetchedSketchDetail, sketchPerms: fetchedSketchPerms } =
    useSoftGrnCreateSketchDetail({
      sketchId: disableSourceFetching ? "" : (sketchId ?? ""),
    });
  const sketchDetail = disableSourceFetching
    ? (sketchDetailResponseOverride?.sketch ?? null)
    : fetchedSketchDetail;
  const canViewFabricDetail = disableSourceFetching
    ? (sketchDetailResponseOverride?.perms.canViewFabricDetail ?? false)
    : (fetchedSketchPerms?.canViewFabricDetail ?? false);

  const sketchFabrics = useMemo(
    () => buildSketchFabricList(sketchDetail),
    [sketchDetail],
  );

  const {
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
  } = useSoftGrnDerivedState({
    form,
    records,
    replacementOrders,
    replacementOrderDetail,
    lockedItemCategory,
  });

  const {
    handleRecordSelectChange,
    handleReplacementOrderChange,
    handleClearRecordSelection,
    handleClearReplacementOrderSelection,
  } = useSoftGrnSourceSelection({
    hasUnsavedChanges: isDirty,
    apiError,
    primarySource,
    formReplacementOrderId: form.replacementOrderId,
    approvedRecords,
    onClearApiError,
    openConfirmModalAsync,
    setReplacementOrderId,
    setRecordId,
    setItems,
    handleRecordSelect,
  });

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const displayError = apiError ?? submitValidationError ?? formError;
  useSoftGrnDisplayErrorFocus({
    displayError,
    displayErrorRef,
    previousDisplayErrorRef,
  });

  useEffect(() => {
    setSubmitValidationError(undefined);
  }, [form.recordId, form.replacementOrderId, form.items]);

  useSoftGrnReplacementOrderSync({
    formRecordId: form.recordId,
    replacementOrderId: form.replacementOrderId,
    replacementOrderDetail,
    appliedReplacementOrderRef,
    setRecordId,
    setItems,
  });

  function handleFormSubmit(data: SoftGrnFormData) {
    setSubmitValidationError(undefined);

    const normalizedRecordId =
      data.recordId?.trim() ||
      (data.replacementOrderId?.trim()
        ? (replacementOrderDetail?.qc.softGrn.record.id ?? "")
        : "");

    const normalizedItems = data.items.map((item) => {
      if (isItemProductCategory(item.itemCategory)) {
        return {
          ...item,
          fabricCategorySketchId: undefined,
          sketchId: item.sketchId ?? recordSketchIdRef.current,
        };
      }

      return {
        ...item,
        sketchId: undefined,
      };
    });

    const totalImportedAmount = normalizedItems.reduce(
      (sum, item) => sum + item.unitPrice * item.importedQuantity,
      0,
    );
    const isRecordSource = !data.replacementOrderId?.trim();
    const recordPaymentAmount = recordDetail?.paymentAmount;

    if (
      isRecordSource &&
      typeof recordPaymentAmount === "number" &&
      totalImportedAmount !== recordPaymentAmount
    ) {
      setSubmitValidationError(
        translateKeyWithParams(GRN.errors.importedTotalMustEqualRecordPayment, {
          importedTotal: formatVnd(totalImportedAmount),
          recordPayment: formatVnd(recordPaymentAmount),
        }),
      );
      return;
    }

    onSubmit({
      ...data,
      recordId: normalizedRecordId,
      items: normalizedItems,
    });
  }

  function handleTitleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    if (apiError) {
      onClearApiError?.();
    }

    handleChange("title")(event);
  }

  return (
    <SoftGrnFormView
      mode={mode}
      pending={pending}
      displayError={displayError}
      displayErrorRef={displayErrorRef}
      formState={{
        form,
        errors,
        touched,
      }}
      sourceSection={{
        recordDetail,
        replacementOrderDetailLoading: disableSourceFetching
          ? false
          : replacementOrderDetailLoading,
        replacementOrdersLoading: contextLoading,
        recordsLoading: contextLoading,
        availableRecordOptions,
        replacementOrderOptions,
        selectedRecord,
        selectedReplacementOrder,
        shouldShowRecordSelect,
        shouldShowRecordClearButton,
        shouldShowReplacementOrderSelect,
        shouldShowReplacementOrderClearButton,
        hasSourceSelection,
        isRecordSource,
        isReplacementOrderSource,
        importedTotalAmount,
      }}
      itemSection={{
        currentItemCategory,
        sketchDetail,
        canViewFabricDetail,
        sketchFabricDetailState,
        sketchFabrics,
        materials,
        products,
        materialWarehouses,
        productWarehouses,
        itemErrors,
        itemTouched,
      }}
      actions={{
        onSubmit: handleSubmit,
        onTitleChange: handleTitleChange,
        onRecordSelectChange: handleRecordSelectChange,
        onReplacementOrderChange: handleReplacementOrderChange,
        onClearRecordSelection: handleClearRecordSelection,
        onClearReplacementOrderSelection: handleClearReplacementOrderSelection,
        onBlur: handleBlur,
        onItemUpdate: updateItem,
        onItemSelect: handleItemSelect,
        onEnterCreateMode: enterItemCreateMode,
        onResetItem: resetItem,
        onItemFieldChange: handleItemFieldChange,
        onItemBlur: handleItemBlur,
        onRemoveItem: removeItem,
        onAddItem: addItem,
      }}
    />
  );
}
