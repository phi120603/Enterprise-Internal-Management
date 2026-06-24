import { useState } from "react";
import {
  DEFAULT_FABRIC_FORM,
  type FabricFormData,
  type FabricFormSavedData,
  mapFabricFormToSavedData,
  mapFabricSavedFormToData,
} from "../../entities/fabric";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import {
  focusFirstError,
  getFormData,
  setFormData,
  validateFields,
} from "@/utils";
import { fabricValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseFabricFormParams = UseDataFormParams<FabricFormData>;

export function useFabricForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseFabricFormParams) {
  const [form, setForm] = useState<FabricFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.FABRIC_FORM) as
        | FabricFormSavedData
        | undefined;
      if (saved) return mapFabricSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_FABRIC_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<FabricFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<FabricFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: FabricFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.FABRIC_FORM,
        mapFabricFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    FabricFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof FabricFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, fabricValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof FabricFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, fabricValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, fabricValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<FabricFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof FabricFormData] = true;
    });
    setTouched(nextTouched);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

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
