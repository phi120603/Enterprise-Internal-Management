import { useState } from "react";
import {
  type CollectionFormData,
  type CollectionFormSavedData,
  DEFAULT_COLLECTION_FORM,
  mapCollectionFormToSavedData,
  mapCollectionSavedFormToData,
} from "@/entities/collection";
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
import { collectionValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseCollectionFormParams = UseDataFormParams<CollectionFormData>;

export function useCollectionForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseCollectionFormParams) {
  const [form, setForm] = useState<CollectionFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.COLLECTION_FORM) as
        | CollectionFormSavedData
        | undefined;
      if (saved) return mapCollectionSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_COLLECTION_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<CollectionFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<CollectionFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: CollectionFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.COLLECTION_FORM,
        mapCollectionFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    CollectionFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof CollectionFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, collectionValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof CollectionFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, collectionValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, collectionValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<CollectionFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof CollectionFormData] = true;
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
