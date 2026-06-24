import { useState } from "react";
import {
  type VendorFormData,
  type VendorFormSavedData,
  DEFAULT_VENDOR_FORM,
  mapVendorFormToSavedData,
  mapVendorSavedFormToData,
} from "@/entities/vendor";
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
import { vendorValidators } from "@/utils/domain/validation";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseVendorFormParams = UseDataFormParams<VendorFormData>;

export function useVendorForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseVendorFormParams) {
  const [form, setForm] = useState<VendorFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.VENDOR_FORM) as
        | VendorFormSavedData
        | undefined;
      if (saved) return mapVendorSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_VENDOR_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<VendorFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<VendorFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: VendorFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.VENDOR_FORM,
        mapVendorFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    VendorFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof VendorFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, vendorValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof VendorFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, vendorValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, vendorValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<VendorFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof VendorFormData] = true;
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
