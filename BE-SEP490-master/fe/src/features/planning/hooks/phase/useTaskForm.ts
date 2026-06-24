import { useEffect, useState } from "react";
import { type TaskFormData, DEFAULT_TASK_FORM } from "../../entities/task";
import { focusFirstError } from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { validateTaskForm } from "../../utils";

type UseTaskFormParams = UseDataFormParams<TaskFormData>;

export function useTaskForm({ initialValues, onSubmit }: UseTaskFormParams) {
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

      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));

      if (touched[key]) {
        const nextErrors = validateTaskForm(form);
        setErrors(nextErrors);
      }
    };

  const handleValueChange = (key: keyof TaskFormData) => (value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (touched[key]) {
      const nextErrors = validateTaskForm({ ...form, [key]: value });
      setErrors(nextErrors);
    }
  };

  const handleBlur = (key: keyof TaskFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateTaskForm(form);
    setErrors(nextErrors);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateTaskForm(form);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<TaskFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof TaskFormData] = true;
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
    handleValueChange,
    handleBlur,
    handleSubmit,
  };
}
