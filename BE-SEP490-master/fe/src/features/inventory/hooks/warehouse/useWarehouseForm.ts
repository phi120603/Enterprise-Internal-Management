import { useState } from "react";
import {
  type WarehouseFormData,
  type WarehouseFormSavedData,
  DEFAULT_WAREHOUSE_FORM,
  mapWarehouseFormToSavedData,
  mapWarehouseSavedFormToData,
} from "@/entities/warehouse";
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
import { warehouseValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseWarehouseFormParams = UseDataFormParams<WarehouseFormData>;

export function useWarehouseForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseWarehouseFormParams) {
  const [form, setForm] = useState<WarehouseFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.WAREHOUSE_FORM) as
        | WarehouseFormSavedData
        | undefined;
      if (saved) return mapWarehouseSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_WAREHOUSE_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<WarehouseFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<WarehouseFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: WarehouseFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.WAREHOUSE_FORM,
        mapWarehouseFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    WarehouseFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof WarehouseFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, warehouseValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof WarehouseFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, warehouseValidators);
    setErrors(nextErrors);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, warehouseValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<WarehouseFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof WarehouseFormData] = true;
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
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
