import { useState } from "react";
import {
  type DraftFormData,
  type DraftFormSavedData,
  DEFAULT_DRAFT_FORM,
  mapDraftFormToSavedData,
  mapDraftSavedFormToData,
} from "@/entities/draft";
import {
  clearFormData,
  focusFirstError,
  getFormData,
  setFormData,
  validateFields,
} from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { draftValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseDraftFormParams = UseDataFormParams<DraftFormData>;

export function useDraftForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseDraftFormParams) {
  // Load from localStorage first, fallback to initialValues or default
  const [form, setForm] = useState<DraftFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.DRAFT_FORM) as
        | DraftFormSavedData
        | undefined;
      if (saved) return mapDraftSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_DRAFT_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<DraftFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<DraftFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  // Helper: update form state and persist to localStorage if needed
  const updateForm = (nextForm: DraftFormData) => {
    setForm(nextForm);
    if (persist) {
      setFormData(
        LOCAL_STORAGE_KEYS.DRAFT_FORM,
        mapDraftFormToSavedData(nextForm),
      );
    }
  };

  // Derived state: sync form with incoming initialValues changes (non-persist mode only)
  const [prevInitialValues, setPrevInitialValues] = useState<
    DraftFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof DraftFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;

      const nextForm = {
        ...form,
        [key]: value,
      };

      updateForm(nextForm);

      if (touched[key]) {
        const nextErrors = validateFields(nextForm, draftValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof DraftFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, draftValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, draftValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<DraftFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof DraftFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    setFormError(undefined);

    onSubmit(form);
  };

  const clearDraft = () => {
    clearFormData(LOCAL_STORAGE_KEYS.DRAFT_FORM);
    updateForm(DEFAULT_DRAFT_FORM);
    setErrors({});
    setTouched({});
    setFormError(undefined);
  };

  return {
    form,
    errors,
    touched,
    formError,
    submit,
    handleChange,
    handleBlur,
    handleSubmit,
    clearDraft,
  };
}
