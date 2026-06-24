import { useEffect, useState } from "react";
import {
  type SketchFormData,
  type SketchFormSavedData,
  DEFAULT_SKETCH_FORM,
  mapSketchFormToSavedData,
  mapSketchSavedFormToData,
} from "@/entities/sketch";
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
import { sketchValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseSketchFormParams = UseDataFormParams<SketchFormData>;

export function useSketchForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseSketchFormParams) {
  // Load from localStorage first, fallback to initialValues or default
  const [form, setForm] = useState<SketchFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.SKETCH_FORM) as
        | SketchFormSavedData
        | undefined;
      if (saved) return mapSketchSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_SKETCH_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<SketchFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<SketchFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  // Sync with initialValues if they change (only for non-persist mode)
  useEffect(() => {
    if (!persist && initialValues) {
      setForm(initialValues);
    }
  }, [initialValues, persist]);

  // Persist form to localStorage on every change
  useEffect(() => {
    if (persist) {
      const saved = mapSketchFormToSavedData(form);
      setFormData(LOCAL_STORAGE_KEYS.SKETCH_FORM, saved);
    }
  }, [form, persist]);

  const handleChange =
    (key: keyof SketchFormData) =>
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

      setForm(nextForm);

      if (touched[key]) {
        const nextErrors = validateFields(nextForm, sketchValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof SketchFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, sketchValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const validate = () => {
    const nextErrors = validateFields(form, sketchValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<SketchFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof SketchFormData] = true;
    });
    setTouched(nextTouched);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }

    return true;
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    if (!validate()) {
      return;
    }

    // run form-level validation
    // const formError = validateSketchForm(form);
    // if (formError) {
    //   setFormError(formError);
    //   return;
    // }

    // no validation issues
    setFormError(undefined);

    onSubmit(form);
  };

  const clearSketch = () => {
    clearFormData(LOCAL_STORAGE_KEYS.SKETCH_FORM);
    setForm(DEFAULT_SKETCH_FORM);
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
    validate,
    handleChange,
    handleBlur,
    handleSubmit,
    clearSketch,
  };
}
