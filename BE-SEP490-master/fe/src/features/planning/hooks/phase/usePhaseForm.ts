import { useEffect, useState } from "react";
import { type PhaseFormData, DEFAULT_PHASE_FORM } from "../../entities/phase";
import { focusFirstError, validateFields } from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
} from "@/types";
import { phaseValidators, validatePhaseFormCrossField } from "../../utils";

type UsePhaseFormParams = UseDataFormParams<PhaseFormData>;

export function usePhaseForm({ initialValues, onSubmit }: UsePhaseFormParams) {
  const [form, setForm] = useState<PhaseFormData>(
    initialValues ?? DEFAULT_PHASE_FORM,
  );

  const [errors, setErrors] = useState<FieldErrors<PhaseFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<PhaseFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const handleChange =
    (key: keyof PhaseFormData) =>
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
        const nextErrors = {
          ...validateFields(nextForm, phaseValidators),
          ...validatePhaseFormCrossField(nextForm),
        };
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof PhaseFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = {
      ...validateFields(form, phaseValidators),
      ...validatePhaseFormCrossField(form),
    };
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = {
      ...validateFields(form, phaseValidators),
      ...validatePhaseFormCrossField(form),
    };
    setErrors(nextErrors);

    const nextTouched: FieldTouched<PhaseFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof PhaseFormData] = true;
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
