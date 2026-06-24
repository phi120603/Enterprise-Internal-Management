import { useState } from "react";
import {
  type PlanFormData,
  type PlanFormSavedData,
  DEFAULT_PLAN_FORM,
  PLAN_TYPE,
  mapPlanFormToSavedData,
  mapPlanSavedFormToData,
} from "../../entities/plan";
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
import { planValidators, validatePlanFormCrossField } from "../../utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

type UsePlanFormParams = UseDataFormParams<PlanFormData>;

export function usePlanForm({
  initialValues,
  onSubmit,
  persist = false,
}: UsePlanFormParams) {
  const [form, setForm] = useState<PlanFormData>(() => {
    if (persist) {
      const saved = getFormData(LOCAL_STORAGE_KEYS.PLAN_FORM) as
        | PlanFormSavedData
        | undefined;
      if (saved) {
        const savedData = mapPlanSavedFormToData(saved);
        if (!initialValues) return savedData;

        const isProduction = initialValues.planType === PLAN_TYPE.production;

        return {
          ...savedData,
          planType: initialValues.planType,
          projectId: initialValues.projectId,
          projectName: initialValues.projectName,
          designPlanId: isProduction ? savedData.designPlanId : "",
          designPlanStartDate: isProduction
            ? savedData.designPlanStartDate
            : "",
          designPlanDueDate: isProduction ? savedData.designPlanDueDate : "",
        };
      }
    }
    return initialValues ?? DEFAULT_PLAN_FORM;
  });

  const [errors, setErrors] = useState<FieldErrors<PlanFormData>>({});
  const [touched, setTouched] = useState<FieldTouched<PlanFormData>>({});
  const [formError, setFormError] = useState<string | undefined>();

  const updateForm = (nextForm: PlanFormData) => {
    setForm(nextForm);
    if (persist)
      setFormData(
        LOCAL_STORAGE_KEYS.PLAN_FORM,
        mapPlanFormToSavedData(nextForm),
      );
  };

  const [prevInitialValues, setPrevInitialValues] = useState<
    PlanFormData | undefined
  >(initialValues);
  if (!persist && initialValues && prevInitialValues !== initialValues) {
    setPrevInitialValues(initialValues);
    setForm(initialValues);
  }

  const handleChange =
    (key: keyof PlanFormData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      const value = e.target.value;
      const nextForm = { ...form, [key]: value };
      updateForm(nextForm);
      if (touched[key]) {
        const nextErrors = {
          ...validateFields(nextForm, planValidators),
          ...validatePlanFormCrossField(nextForm),
        };
        setErrors(nextErrors);
      }
    };

  const handleBlur = (key: keyof PlanFormData) => () => {
    setTouched((prev) => ({ ...prev, [key]: true }));

    const nextErrors = {
      ...validateFields(form, planValidators),
      ...validatePlanFormCrossField(form),
    };
    setErrors(nextErrors);
  };

  const submit = () => {
    onSubmit(form);
  };

  const handleSubmit = (e?: React.SyntheticEvent<HTMLFormElement>) => {
    e?.preventDefault();

    const nextErrors = {
      ...validateFields(form, planValidators),
      ...validatePlanFormCrossField(form),
    };
    setErrors(nextErrors);

    const nextTouched: FieldTouched<PlanFormData> = {};
    Object.keys(form).forEach((k) => {
      nextTouched[k as keyof PlanFormData] = true;
    });
    setTouched(nextTouched);

    // stop if field errors exist
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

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
