import { DOUBLE_MAX } from "@/data/constants/numeric-limits";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { isValidNoSpecialChars, validationMessage } from "@/utils";
import {
  EXECUTION_MAX_LENGTH,
  type ExecutionFormData,
} from "../../entities/execution";

const EXECUTION = LOCALE_KEYS.planning.execution;

export const validateExecutionName: FieldValidator = (value) => {
  if (!String(value).trim()) {
    return validationMessage.required(EXECUTION.labels.name);
  }

  if (!isValidNoSpecialChars(String(value).trim())) {
    return validationMessage.invalidCharacters(EXECUTION.labels.name);
  }

  if (String(value).length > EXECUTION_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      EXECUTION.labels.name,
      EXECUTION_MAX_LENGTH.name,
    );
  }

  return undefined;
};

function validateNonNegativeNumber(
  value: unknown,
  fieldKey: string,
  maxValue = DOUBLE_MAX,
): string | undefined {
  if (!String(value).trim()) {
    return validationMessage.required(fieldKey);
  }

  const numericValue = Number(value);
  if (Number.isNaN(numericValue) || numericValue < 0) {
    return validationMessage.invalidNumber(fieldKey);
  }

  if (numericValue > maxValue) {
    return validationMessage.maxValue(fieldKey, maxValue);
  }

  return undefined;
}

export const validateExecutionProgress: FieldValidator = (value) => {
  const numericError = validateNonNegativeNumber(
    value,
    EXECUTION.labels.progress,
    100,
  );
  if (numericError) return numericError;

  const numericValue = Number(value);
  if (numericValue > 100) {
    return validationMessage.maxValue(EXECUTION.labels.progress, 100);
  }

  return undefined;
};

export const validateExecutionStartDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(EXECUTION.labels.startDate);
  }

  return undefined;
};

export const validateExecutionDueDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(EXECUTION.labels.dueDate);
  }

  return undefined;
};

export const validateExecutionNote: FieldValidator = (value) => {
  if (String(value).length > EXECUTION_MAX_LENGTH.note) {
    return validationMessage.maxLength(
      LOCALE_KEYS.common.notes,
      EXECUTION_MAX_LENGTH.note,
    );
  }

  return undefined;
};

export const executionValidators: FieldValidatorMap<ExecutionFormData> = {
  name: validateExecutionName,
  progress: validateExecutionProgress,
  startDate: validateExecutionStartDate,
  dueDate: validateExecutionDueDate,
  note: validateExecutionNote,
};

export function validateExecutionFormCrossField(
  form: ExecutionFormData,
  options?: { minStartDate?: string },
): Partial<Record<keyof ExecutionFormData, string>> {
  const errors: Partial<Record<keyof ExecutionFormData, string>> = {};

  if (form.startDate && form.dueDate && form.dueDate < form.startDate) {
    errors.dueDate = validationMessage.afterDate(
      EXECUTION.labels.dueDate,
      EXECUTION.labels.startDate,
    );
  }

  if (
    options?.minStartDate &&
    form.startDate &&
    form.startDate < options.minStartDate
  ) {
    errors.startDate = translateKey(
      LOCALE_KEYS.planning.execution.errors.startBeforeTaskStart,
    );
  }

  return errors;
}
