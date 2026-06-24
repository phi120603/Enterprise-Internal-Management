import { useCallback, useRef, useState } from "react";
import {
  PRODUCTIVITY_FORM_DEFAULTS,
  type ProductivityFormData,
  validateProductivityValue,
  validateProductivityUnit,
  validateProductivityWorkingHoursPerDay,
} from "../../entities/productivity";
import { type FieldErrors, type FieldTouched } from "@/types";
import { focusFirstError } from "@/utils";

const productivityValidators: Record<
  keyof ProductivityFormData,
  (value: string) => string | undefined
> = {
  productivity: validateProductivityValue,
  unit: validateProductivityUnit,
  workingHoursPerDay: validateProductivityWorkingHoursPerDay,
};

function runValidation(
  draft: ProductivityFormData,
): FieldErrors<ProductivityFormData> {
  const errors: FieldErrors<ProductivityFormData> = {};
  for (const key of Object.keys(productivityValidators) as Array<
    keyof ProductivityFormData
  >) {
    const error = productivityValidators[key](draft[key]);
    if (error) errors[key] = error;
  }
  return errors;
}

export function useProductivityForm() {
  const [draft, setDraft] = useState<ProductivityFormData>(
    PRODUCTIVITY_FORM_DEFAULTS,
  );
  const savedRef = useRef<ProductivityFormData>(PRODUCTIVITY_FORM_DEFAULTS);
  const [errors, setErrors] = useState<FieldErrors<ProductivityFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<ProductivityFormData>>(
    {},
  );

  const saved = savedRef.current;

  const isDirty = (
    Object.keys(draft) as Array<keyof ProductivityFormData>
  ).some((key) => draft[key] !== saved[key]);

  const updateField = useCallback(
    <K extends keyof ProductivityFormData>(
      key: K,
      value: ProductivityFormData[K],
    ) => {
      setDraft((prev) => {
        const next = { ...prev, [key]: value };
        setErrors((prevErrors) => {
          if (touched[key]) {
            return { ...prevErrors, ...runValidation(next) };
          }
          return { ...prevErrors, [key]: undefined };
        });
        return next;
      });
    },
    [touched],
  );

  const handleBlur = useCallback(
    (key: keyof ProductivityFormData) => () => {
      setTouched((prev) => ({ ...prev, [key]: true }));
      setErrors((prev) => ({ ...prev, ...runValidation(draft) }));
    },
    [draft],
  );

  const validate = useCallback((): boolean => {
    const nextErrors = runValidation(draft);
    setErrors(nextErrors);

    const nextTouched: FieldTouched<ProductivityFormData> = {};
    for (const key of Object.keys(draft) as Array<keyof ProductivityFormData>) {
      nextTouched[key] = true;
    }
    setTouched(nextTouched);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return false;
    }
    return true;
  }, [draft]);

  const markSaved = useCallback(() => {
    savedRef.current = { ...draft };
    setErrors({});
  }, [draft]);

  const initialize = useCallback((next: ProductivityFormData) => {
    const normalized = { ...next };
    savedRef.current = normalized;
    setDraft(normalized);
    setErrors({});
  }, []);

  return {
    draft,
    errors,
    touched,
    isDirty,
    updateField,
    handleBlur,
    validate,
    markSaved,
    initialize,
  };
}
