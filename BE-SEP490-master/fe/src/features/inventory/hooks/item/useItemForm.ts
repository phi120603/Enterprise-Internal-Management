import { useState } from "react";
import {
  type ItemFormData,
  type ItemFormSavedData,
  DEFAULT_ITEM_FORM,
  mapItemFormToSavedData,
  mapItemSavedFormToData,
} from "@/entities/item";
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
import { itemValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseItemFormParams = UseDataFormParams<ItemFormData>;

export function useItemForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseItemFormParams) {
  const [form, setForm] = useState<ItemFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.ITEM_FORM) as
        | ItemFormSavedData
        | undefined;
      if (saved) return mapItemSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_ITEM_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<ItemFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<ItemFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: ItemFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.ITEM_FORM,
        mapItemFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    ItemFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof ItemFormData) =>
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
        const nextErrors = validateFields(nextForm, itemValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof ItemFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, itemValidators);
    setErrors(nextErrors);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, itemValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<ItemFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof ItemFormData] = true;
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
