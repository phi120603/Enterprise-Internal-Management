import { useEffect, useState } from "react";
import {
  type HardGrnFormData,
  type HardGrnFormSavedData,
  DEFAULT_HARD_GRN_FORM,
  mapHardGrnFormToSavedData,
  mapHardGrnSavedFormToData,
} from "@/features/application/entities/hard-grn";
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
import { useGlobalModal } from "@/app/providers/global-modal-provider";
import { MESSAGES } from "@/data/constants/messages";
import { useCreateHardGrnSoftGrnDetail } from "@/features/application/hooks/soft-grn";
import { filterHardGrnPreviewItems } from "@/features/application/utils/preview-soft-grn-items";

type UseHardGrnFormParams = UseDataFormParams<HardGrnFormData> & {
  mode: DataFormMode;
  apiError?: string;
  onClearApiError?: () => void;
  onDirtyChange?: (isDirty: boolean) => void;
  initialItems?: SoftItem[];
};

const HARD_GRN = LOCALE_KEYS.application.hardGrn;

export function useHardGrnForm({
  mode,
  initialValues,
  onSubmit,
  apiError,
  onClearApiError,
  onDirtyChange,
  initialItems,
}: UseHardGrnFormParams) {
  const isUpdateMode = mode === DATA_FORM_MODES.update;

  const [form, setForm] = useState<HardGrnFormData>(() => {
    if (initialValues) {
      return initialValues;
    }

    if (isUpdateMode) {
      return DEFAULT_HARD_GRN_FORM;
    }

    const saved = getFormData(LOCAL_STORAGE_KEYS.HARD_GRN_FORM) as
      | HardGrnFormSavedData
      | undefined;
    if (saved) return mapHardGrnSavedFormToData(saved);
    return DEFAULT_HARD_GRN_FORM;
  });
  const [softGrnItems, setSoftGrnItems] = useState<SoftItem[]>(
    initialItems ?? [],
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof HardGrnFormData, string>>
  >({});
  const [touched, setTouched] = useState<FieldTouched<HardGrnFormData>>({});
  const [isDirty, setIsDirty] = useState(false);
  const { openConfirmModalAsync } = useGlobalModal();

  const softGrnId = form.softGrnId.trim();
  const {
    softGrn: selectedSoftGrnDetail,
    loading: loadingSoftGrnDetail,
    error: softGrnDetailError,
  } = useCreateHardGrnSoftGrnDetail({ id: isUpdateMode ? "" : softGrnId });

  useEffect(() => {
    if (!isUpdateMode || !initialValues) return;

    setForm(initialValues);
    setSoftGrnItems(initialItems ?? []);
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
        filterHardGrnPreviewItems(selectedSoftGrnDetail.items ?? []),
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

  function persistCreateDraft(nextForm: HardGrnFormData) {
    if (isUpdateMode) {
      return;
    }

    setFormData(
      LOCAL_STORAGE_KEYS.HARD_GRN_FORM,
      mapHardGrnFormToSavedData(nextForm),
    );
  }

  function markDirty() {
    if (!isDirty) {
      setIsDirty(true);
    }
  }

  function handleBlur(field: keyof HardGrnFormData) {
    return () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => {
        const next = { ...prev };

        if (field === "title") {
          next.title = form.title.trim()
            ? undefined
            : translateKey(HARD_GRN.errors.invalidTitle);
        }

        if (field === "softGrnId") {
          next.softGrnId = form.softGrnId
            ? undefined
            : validationMessage.required(HARD_GRN.labels.softGrn);
        }

        return next;
      });
    };
  }

  function handleTitleChange(
    event: React.ChangeEvent<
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
    persistCreateDraft(nextForm);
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
      persistCreateDraft(nextForm);
      return;
    }

    const nextForm = { ...form, softGrnId: option.value };
    setForm(nextForm);
    setSoftGrnItems([]);
    persistCreateDraft(nextForm);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof HardGrnFormData, string>> = {};

    if (!form.title.trim()) {
      nextErrors.title = translateKey(HARD_GRN.errors.invalidTitle);
    }

    if (!form.softGrnId) {
      nextErrors.softGrnId = validationMessage.required(
        HARD_GRN.labels.softGrn,
      );
    }

    setErrors(nextErrors);

    const nextTouched: FieldTouched<HardGrnFormData> = {};
    (Object.keys(form) as (keyof HardGrnFormData)[]).forEach((key) => {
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
