import { useEffect, useState } from "react";
import { focusFirstError } from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { type TaskFormData, DEFAULT_TASK_FORM } from "../../entities/task";
import { validateTaskForm } from "../../utils";

type UseTaskFormParams = UseDataFormParams<TaskFormData> & {
  validateProductivity?: boolean;
};

export function useTaskForm({
  initialValues,
  onSubmit,
  validateProductivity = true,
}: UseTaskFormParams) {
  const [form, setForm] = useState<TaskFormData>(
    initialValues ?? DEFAULT_TASK_FORM,
  );
  const [errors, setErrors] = useState<FieldErrors<TaskFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<TaskFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const handleChange =
    (key: keyof TaskFormData) =>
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
        const nextErrors = validateTaskForm(nextForm, {
          validateProductivity,
        });
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof TaskFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateTaskForm(form, {
      validateProductivity,
    });
    setErrors(nextErrors);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTouched = Object.keys(form).reduce<FieldTouched<TaskFormData>>(
      (acc, key) => ({
        ...acc,
        [key]: true,
      }),
      {},
    );
    setTouched(nextTouched);

    const nextErrors = validateTaskForm(form, {
      validateProductivity,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormError(undefined);
      focusFirstError(nextErrors);
      return;
    }

    setFormError(undefined);
    await onSubmit(form);
  };

  return {
    form,
    touched,
    errors,
    formError,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
