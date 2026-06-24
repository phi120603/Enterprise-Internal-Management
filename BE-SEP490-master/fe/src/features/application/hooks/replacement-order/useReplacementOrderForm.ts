import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  type ReplacementOrderFormData,
  type ReplacementOrderFormSavedData,
  DEFAULT_QC_FORM,
  mapReplacementOrderFormToSavedData,
  mapReplacementOrderSavedFormToData,
} from "@/features/application/entities/replacement-order";
import { type SoftItem } from "@/entities/soft-item";
import {
  DATA_FORM_MODES,
  type DataFormMode,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { getFormData, setFormData, validationMessage } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type SelectOption } from "@/components/composite/select-field/SelectField";
import { filterReplacementOrderPreviewItems } from "@/features/application/utils/preview-soft-grn-items";
import { useGlobalModal } from "@/app/providers/global-modal-provider";
import { MESSAGES } from "@/data/constants/messages";
import { useCreateReplacementOrderSoftGrnDetail } from "@/features/application/hooks/soft-grn";

type UseReplacementOrderFormParams = {
  mode: DataFormMode;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
  initialItems?: SoftItem[];
} & UseDataFormParams<ReplacementOrderFormData>;

const REPLACEMENT_ORDER = LOCALE_KEYS.application.replacementOrder;

export function useReplacementOrderForm({
  mode,
  initialValues,
  onSubmit,
  apiError,
  onClearApiError,
  onDirtyChange,
  initialItems,
}: UseReplacementOrderFormParams) {
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const [form, setForm] = useState<ReplacementOrderFormData>(() => {
    if (initialValues) {
      return initialValues;
    }

    if (isUpdateMode) {
      return DEFAULT_QC_FORM;
    }

    const saved = getFormData(LOCAL_STORAGE_KEYS.REPLACEMENT_ORDER_FORM) as
      | ReplacementOrderFormSavedData
      | undefined;
    if (saved) return mapReplacementOrderSavedFormToData(saved);
    return DEFAULT_QC_FORM;
  });
  const [softGrnItems, setSoftGrnItems] = useState<SoftItem[]>(
    filterReplacementOrderPreviewItems(initialItems ?? []),
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof ReplacementOrderFormData, string>>
  >({});
  const [touched, setTouched] = useState<
    FieldTouched<ReplacementOrderFormData>
  >({});
  const [isDirty, setIsDirty] = useState(false);
  const { openConfirmModalAsync } = useGlobalModal();

  const softGrnId = form.softGrnId.trim();
  const {
    softGrn: selectedSoftGrnDetail,
    loading: loadingSoftGrnDetail,
    error: softGrnDetailError,
  } = useCreateReplacementOrderSoftGrnDetail({
    id: isUpdateMode ? "" : softGrnId,
  });

  useEffect(() => {
    if (!isUpdateMode || !initialValues) return;

    setForm(initialValues);
    setSoftGrnItems(filterReplacementOrderPreviewItems(initialItems ?? []));
    setErrors({});
    setTouched({});
    setIsDirty(false);
  }, [initialValues, initialItems, isUpdateMode]);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (isUpdateMode) {
      return;
    }

    if (!softGrnId) {
      setSoftGrnItems([]);
      return;
    }

    if (loadingSoftGrnDetail) {
      return;
    }

    if (selectedSoftGrnDetail) {
      setSoftGrnItems(
        filterReplacementOrderPreviewItems(selectedSoftGrnDetail.items ?? []),
      );
      return;
    }

    if (softGrnDetailError) {
      setSoftGrnItems([]);
    }
  }, [
    loadingSoftGrnDetail,
    selectedSoftGrnDetail,
    softGrnDetailError,
    softGrnId,
    isUpdateMode,
  ]);

  function persistDraft(nextForm: ReplacementOrderFormData) {
    if (isUpdateMode) {
      return;
    }

    setFormData(
      LOCAL_STORAGE_KEYS.REPLACEMENT_ORDER_FORM,
      mapReplacementOrderFormToSavedData(nextForm),
    );
  }

  function markDirty() {
    if (!isDirty) {
      setIsDirty(true);
    }
  }

  function handleBlur(field: keyof ReplacementOrderFormData) {
    return () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const next = { ...prev };

        if (field === "title") {
          next.title = form.title.trim()
            ? undefined
            : translateKey(REPLACEMENT_ORDER.errors.invalidTitle);
        }

        if (field === "softGrnId") {
          next.softGrnId = form.softGrnId
            ? undefined
            : validationMessage.required(REPLACEMENT_ORDER.labels.softGrn);
        }

        return next;
      });
    };
  }

  function handleTitleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    if (apiError) {
      onClearApiError?.();
    }

    markDirty();
    setErrors((prev) => ({ ...prev, title: undefined }));

    const nextForm = { ...form, title: event.target.value };
    setForm(nextForm);
    persistDraft(nextForm);
  }

  async function handleSoftGrnChange(option: SelectOption<string> | null) {
    if (isUpdateMode) {
      return;
    }

    if (softGrnItems.length > 0) {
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

    if (apiError) {
      onClearApiError?.();
    }

    markDirty();
    setErrors((prev) => ({ ...prev, softGrnId: undefined }));

    if (!option) {
      const nextForm = { ...form, softGrnId: "" };
      setForm(nextForm);
      setSoftGrnItems([]);
      persistDraft(nextForm);
      return;
    }

    const nextForm = { ...form, softGrnId: option.value };
    setForm(nextForm);
    setSoftGrnItems([]);
    persistDraft(nextForm);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof ReplacementOrderFormData, string>> =
      {};

    if (!form.title.trim()) {
      nextErrors.title = translateKey(REPLACEMENT_ORDER.errors.invalidTitle);
    }

    if (!form.softGrnId) {
      nextErrors.softGrnId = validationMessage.required(
        REPLACEMENT_ORDER.labels.softGrn,
      );
    }

    setErrors(nextErrors);

    const nextTouched: FieldTouched<ReplacementOrderFormData> = {};
    (Object.keys(form) as (keyof ReplacementOrderFormData)[]).forEach((key) => {
      (nextTouched as Record<string, boolean>)[key] = true;
    });
    setTouched(nextTouched);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit(form);
  }

  return {
    form,
    softGrnItems,
    errors,
    touched,
    isUpdateMode,
    handleBlur,
    handleTitleChange,
    handleSoftGrnChange,
    handleSubmit,
  };
}
