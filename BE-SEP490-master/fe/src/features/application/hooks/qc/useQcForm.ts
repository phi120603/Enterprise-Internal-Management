import { useEffect, useMemo, useState } from "react";
import { useGlobalModal } from "@/app/providers/global-modal-provider";
import { MESSAGES } from "@/data/constants/messages";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useCreateQcSoftGrnDetail } from "@/features/application/hooks/soft-grn";
import {
  DEFAULT_QC_FORM,
  mapSoftGrnDetailDomainToQcItems,
  mapQcFormToSavedData,
  mapQcSavedFormToData,
  type QcFormData,
  type QcFormSavedData,
} from "@/features/application/entities/qc";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { getFormData, setFormData, validationMessage } from "@/utils";
import {
  DATA_FORM_MODES,
  type DataFormMode,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { type SelectOption } from "@/components/composite/select-field/SelectField";

type UseQcFormParams = UseDataFormParams<QcFormData> & {
  mode: DataFormMode;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
};

const QC = LOCALE_KEYS.application.qc;

export function useQcForm({
  mode,
  initialValues,
  onSubmit,
  apiError,
  onClearApiError,
  onDirtyChange,
}: UseQcFormParams) {
  const isUpdateMode = mode === DATA_FORM_MODES.update;
  const { openConfirmModalAsync } = useGlobalModal();

  const [form, setForm] = useState<QcFormData>(() => {
    if (initialValues) {
      return initialValues;
    }

    if (isUpdateMode) {
      return DEFAULT_QC_FORM;
    }

    const saved = getFormData(LOCAL_STORAGE_KEYS.QC_FORM) as
      | QcFormSavedData
      | undefined;
    if (saved) return mapQcSavedFormToData(saved);
    return DEFAULT_QC_FORM;
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof QcFormData, string>>
  >({});
  const [touched, setTouched] = useState<FieldTouched<QcFormData>>({});
  const [itemsClientError, setItemsClientError] = useState<
    string | undefined
  >();
  const [isDirty, setIsDirty] = useState(false);

  const softGrnId = form.softGrnId.trim();
  const {
    softGrn: selectedSoftGrnDetail,
    loading: loadingSoftGrnDetail,
    error: softGrnDetailError,
  } = useCreateQcSoftGrnDetail({ id: isUpdateMode ? "" : softGrnId });
  const isSoftGrnDetailLoading = !isUpdateMode && loadingSoftGrnDetail;

  useEffect(() => {
    if (!isUpdateMode || !initialValues) return;

    setForm(initialValues);
    setErrors({});
    setTouched({});
    setItemsClientError(undefined);
    setIsDirty(false);
  }, [initialValues, isUpdateMode]);

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  useEffect(() => {
    if (isUpdateMode) {
      setItemsClientError(undefined);
      return;
    }

    if (!softGrnId) {
      setItemsClientError(undefined);
      return;
    }

    if (isSoftGrnDetailLoading) {
      return;
    }

    if (selectedSoftGrnDetail) {
      const items = mapSoftGrnDetailDomainToQcItems(selectedSoftGrnDetail);
      setForm((prev) => {
        if (prev.softGrnId.trim() !== softGrnId) return prev;
        return { ...prev, items };
      });
      setItemsClientError(undefined);
      return;
    }

    if (softGrnDetailError) {
      setForm((prev) => {
        if (prev.softGrnId.trim() !== softGrnId) return prev;
        return { ...prev, items: [] };
      });
      setItemsClientError(translateKey(QC.errors.loadSoftGrnLinesFailed));
    }
  }, [
    isSoftGrnDetailLoading,
    selectedSoftGrnDetail,
    softGrnDetailError,
    softGrnId,
    isUpdateMode,
  ]);

  const isSubmitDisabled = useMemo(
    () =>
      isSoftGrnDetailLoading || (!!form.softGrnId && form.items.length === 0),
    [isSoftGrnDetailLoading, form.softGrnId, form.items.length],
  );

  function persistCreateDraft(nextForm: QcFormData) {
    if (isUpdateMode) return;

    setFormData(LOCAL_STORAGE_KEYS.QC_FORM, mapQcFormToSavedData(nextForm));
  }

  function markDirty() {
    if (!isDirty) setIsDirty(true);
  }

  function handleBlur(field: keyof Omit<QcFormData, "items">) {
    return () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const newErrors = { ...prev };
        if (field === "title" && !form.title.trim()) {
          newErrors.title = translateKey(QC.errors.invalidTitle);
        } else if (field === "title") {
          newErrors.title = undefined;
        }
        if (field === "softGrnId" && !form.softGrnId) {
          newErrors.softGrnId = validationMessage.required(QC.labels.softGrn);
        } else if (field === "softGrnId") {
          newErrors.softGrnId = undefined;
        }
        return newErrors;
      });
    };
  }

  function handleTitleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    if (apiError) onClearApiError?.();
    markDirty();
    setErrors((prev) => ({ ...prev, title: undefined }));
    const nextForm = { ...form, title: e.target.value };
    setForm(nextForm);
    persistCreateDraft(nextForm);
  }

  async function handleSoftGrnChange(option: SelectOption<string> | null) {
    if (isUpdateMode) return;

    if (form.items.length > 0) {
      const confirmed = await openConfirmModalAsync({
        title: MESSAGES.navigation.leaveWarningTitle,
        message: MESSAGES.navigation.leaveWarningMessage,
        confirmLabel: MESSAGES.navigation.leaveAction,
        cancelLabel: MESSAGES.system.cancel,
      });
      if (!confirmed) return;
    }
    if (apiError) onClearApiError?.();
    markDirty();
    setItemsClientError(undefined);
    setErrors((prev) => ({ ...prev, softGrnId: undefined }));
    if (!option) {
      const nextForm = { ...form, softGrnId: "", items: [] };
      setForm(nextForm);
      persistCreateDraft(nextForm);
      return;
    }
    const nextForm = { ...form, softGrnId: option.value, items: [] };
    setForm(nextForm);
    persistCreateDraft(nextForm);
  }

  function handlePassedQuantityChange(index: number, value: number) {
    markDirty();
    setForm((prev) => {
      const items = prev.items.map((item, i) => {
        if (i !== index) return item;
        const passed = Math.max(0, Math.min(value, item.importedQuantity));
        return {
          ...item,
          passedQuantity: passed,
          failedQuantity: item.importedQuantity - passed,
        };
      });
      return { ...prev, items };
    });
  }

  function handleNoteChange(index: number, value: string) {
    markDirty();
    setForm((prev) => {
      const items = prev.items.map((item, i) =>
        i === index ? { ...item, note: value } : item,
      );
      return { ...prev, items };
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const newErrors: Partial<Record<keyof QcFormData, string>> = {};
    if (!form.title.trim()) {
      newErrors.title = translateKey(QC.errors.invalidTitle);
    }
    if (!form.softGrnId) {
      newErrors.softGrnId = validationMessage.required(QC.labels.softGrn);
    }
    setErrors(newErrors);
    setItemsClientError(undefined);

    const nextTouched: FieldTouched<QcFormData> = {};
    (Object.keys(form) as (keyof QcFormData)[]).forEach((k) => {
      if (k !== "items") {
        (nextTouched as Record<string, boolean>)[k] = true;
      }
    });
    setTouched(nextTouched);

    if (Object.keys(newErrors).length > 0) return;

    if (isSoftGrnDetailLoading) {
      setItemsClientError(translateKey(QC.errors.loadingSoftGrnDetail));
      return;
    }
    if (form.items.length === 0) {
      setItemsClientError(translateKey(QC.errors.emptyItems));
      return;
    }

    onSubmit(form);
  }

  return {
    form,
    errors,
    touched,
    itemsClientError,
    isUpdateMode,
    loadingSoftGrnDetail: isSoftGrnDetailLoading,
    isSubmitDisabled,
    handleBlur,
    handleTitleChange,
    handleSoftGrnChange,
    handlePassedQuantityChange,
    handleNoteChange,
    handleSubmit,
  };
}
