import { useEffect, useState } from "react";
import {
  type DepartmentFormData,
  DEFAULT_DEPARTMENT_FORM,
} from "@/entities/department";
import { focusFirstError, validateFields } from "@/utils";
import {
  type FieldErrors,
  type FieldTouched,
  type UseDataFormParams,
  DATA_FORM_MODES,
  type DataFormMode,
} from "@/types";
import {
  departmentCreateValidators,
  departmentUpdateValidators,
} from "../../utils";

type UseDepartmentFormParams = UseDataFormParams<DepartmentFormData> & {
  mode?: DataFormMode;
};

export function useDepartmentForm({
  initialValues,
  onSubmit,
  mode = DATA_FORM_MODES.update,
}: UseDepartmentFormParams) {
  const validators =
    mode === DATA_FORM_MODES.create
      ? departmentCreateValidators
      : departmentUpdateValidators;
  const [form, setForm] = useState<DepartmentFormData>(
    initialValues ?? DEFAULT_DEPARTMENT_FORM,
  );

  const [errors, setErrors] = useState<FieldErrors<DepartmentFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<DepartmentFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  useEffect(() => {
    if (initialValues) {
      setForm(initialValues);
    }
  }, [initialValues]);

  const handleChange =
    (key: keyof DepartmentFormData) =>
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
        const nextErrors = validateFields(form, validators);
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof DepartmentFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = validateFields(form, validators);
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = validateFields(form, validators);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<DepartmentFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof DepartmentFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // run form-level validation
    // const formError = validateDepartmentForm(form);
    // if (formError) {
    //   setFormError(formError);
    //   return;
    // }

    // no validation issues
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
