import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type PlanFormData, PLAN_MAX_LENGTH } from "../../entities/plan";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { isValidNoSpecialChars, validationMessage } from "@/utils";
import { stripHtmlTags } from "@/lib/richText.util";
import { INT_MAX } from "@/data/constants/numeric-limits";

const PLAN = LOCALE_KEYS.planning.plan;

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(PLAN.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(PLAN.labels.name);
  }

  if (value.length > PLAN_MAX_LENGTH.name) {
    return validationMessage.maxLength(PLAN.labels.name, PLAN_MAX_LENGTH.name);
  }

  return undefined;
};

export const validateDescription: FieldValidator = (value) => {
  if (!stripHtmlTags(value)) {
    return validationMessage.richTextRequired(PLAN.labels.description);
  }

  return undefined;
};

export const validateStartDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(PLAN.labels.startDate);
  }

  return undefined;
};

export const validateDueDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(PLAN.labels.dueDate);
  }

  return undefined;
};

export const validateTarget: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(PLAN.labels.target);
  }

  const num = Number(value);
  if (Number.isNaN(num)) {
    return validationMessage.invalidNumber(PLAN.labels.target);
  }

  if (num <= 0) {
    return validationMessage.greaterThan(PLAN.labels.target, 0);
  }

  if (num > INT_MAX) {
    return validationMessage.maxValue(PLAN.labels.target, INT_MAX);
  }

  return undefined;
};

export const planValidators: FieldValidatorMap<PlanFormData> = {
  name: validateName,
  description: validateDescription,
  startDate: validateStartDate,
  dueDate: validateDueDate,
  target: validateTarget,
};

export function validatePlanFormCrossField(
  form: PlanFormData,
): Partial<Record<keyof PlanFormData, string>> {
  const errors: Partial<Record<keyof PlanFormData, string>> = {};

  if (form.startDate && form.dueDate && form.dueDate < form.startDate) {
    errors.dueDate = validationMessage.afterDate(
      PLAN.labels.dueDate,
      PLAN.labels.startDate,
    );
  }

  if (
    form.planType === "production" &&
    form.startDate &&
    form.designPlanDueDate &&
    form.startDate <= form.designPlanDueDate
  ) {
    errors.startDate = translateKey(PLAN.errors.productionStartAfterDesignDue);
  }

  return errors;
}
