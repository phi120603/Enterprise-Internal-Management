import { useState } from "react";
import {
  type UncFormData,
  type UncFormSavedData,
  DEFAULT_UNC_FORM,
  mapUncFormToSavedData,
  mapUncSavedFormToData,
} from "../../entities/unc";
import {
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
import { uncValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseUncFormParams = UseDataFormParams<UncFormData>;

export function useUncForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseUncFormParams) {
  const [form, setForm] = useState<UncFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.UNC_FORM) as
        | UncFormSavedData
        | undefined;
      if (saved) return mapUncSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_UNC_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<UncFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<UncFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: UncFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(LOCAL_STORAGE_KEYS.UNC_FORM, mapUncFormToSavedData(nextForm));
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    UncFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof UncFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, uncValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof UncFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, uncValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, uncValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<UncFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof UncFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // run form-level validation
    // const formError = validateUncForm(form);
    // if (formError) {
    //   setFormError(formError);
    //   return;
    // }

    // no validation issues
    setFormError(undefined);

    onSubmit(form);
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
  };
}
