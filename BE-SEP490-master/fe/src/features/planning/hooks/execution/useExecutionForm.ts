import { useEffect, useState } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { focusFirstError, validateFields } from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import {
  DEFAULT_EXECUTION_FORM,
  type ExecutionFormData,
} from "../../entities/execution";
import {
  executionValidators,
  validateExecutionFormCrossField,
} from "../../utils";

type UseExecutionFormParams = UseDataFormParams<ExecutionFormData> & {
  minStartDate?: string;
  minProgress?: number;
};

const EXECUTION = LOCALE_KEYS.planning.execution;

export function useExecutionForm({
  initialValues,
  onSubmit,
  minStartDate,
  minProgress,
}: UseExecutionFormParams) {
  const [form, setForm] = useState<ExecutionFormData>(
    initialValues ?? DEFAULT_EXECUTION_FORM,
  );
  const [errors, setErrors] = useState<FieldErrors<ExecutionFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<ExecutionFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  function applyBackendParityValidation(
    nextForm: ExecutionFormData,
    nextErrors: FieldErrors<ExecutionFormData>,
  ): FieldErrors<ExecutionFormData> {
    const errors = { ...nextErrors };

    if (minProgress != null) {
      if (minProgress >= 100) {
        errors.progress = translateKey(
          EXECUTION.errors.taskCompletedNoExecution,
        );
      } else {
        const progressValue = Number(nextForm.progress);
        if (Number.isFinite(progressValue) && progressValue < minProgress) {
          errors.progress = translateKey(
            EXECUTION.errors.progressCannotDecrease,
          );
        }
      }
    }

    return errors;
  }

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const handleChange =
    (key: keyof ExecutionFormData) =>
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
        const allErrors = {
          ...validateFields(nextForm, executionValidators),
          ...validateExecutionFormCrossField(nextForm, { minStartDate }),
        };
        setErrors(applyBackendParityValidation(nextForm, allErrors));
      }
    };

  const handleBlur = (key: keyof ExecutionFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const allErrors = {
      ...validateFields(form, executionValidators),
      ...validateExecutionFormCrossField(form, { minStartDate }),
    };
    setErrors(applyBackendParityValidation(form, allErrors));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextTouched = Object.keys(form).reduce<
      FieldTouched<ExecutionFormData>
    >((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(nextTouched);

    const allErrors = {
      ...validateFields(form, executionValidators),
      ...validateExecutionFormCrossField(form, { minStartDate }),
    };
    const validatedErrors = applyBackendParityValidation(form, allErrors);
    setErrors(validatedErrors);

    if (Object.keys(validatedErrors).length > 0) {
      setFormError(undefined);
      focusFirstError(validatedErrors);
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
