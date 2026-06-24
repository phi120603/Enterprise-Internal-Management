import { useState } from "react";
import {
  type ProjectFormData,
  type ProjectFormSavedData,
  DEFAULT_PROJECT_FORM,
  mapProjectFormToSavedData,
  mapProjectSavedFormToData,
} from "../../entities/project";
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
import { projectValidators } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UseProjectFormParams = UseDataFormParams<ProjectFormData>;

export function useProjectForm({
  initialValues,
  onSubmit,
  persist = false,
}: UseProjectFormParams) {
  const [form, setForm] = useState<ProjectFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.PROJECT_FORM) as
        | ProjectFormSavedData
        | undefined;
      if (saved) return mapProjectSavedFormToData(saved);
    }
    return initialValues ?? DEFAULT_PROJECT_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<ProjectFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<ProjectFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: ProjectFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.PROJECT_FORM,
        mapProjectFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    ProjectFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof ProjectFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = validateFields(nextForm, projectValidators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof ProjectFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, projectValidators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, projectValidators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<ProjectFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof ProjectFormData] = true;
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
