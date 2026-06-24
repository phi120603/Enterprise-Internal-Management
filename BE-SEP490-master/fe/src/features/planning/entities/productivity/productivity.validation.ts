import { type FieldValidator } from "@/types";
import { validationMessage } from "@/utils";
import { LOCALE_KEYS } from "@/locales";
import { PRODUCTIVITY_MAX_LENGTH } from "./productivity.form";

const SK = LOCALE_KEYS.setting;

export const validateProductivityValue: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SK.productivityValue);
  }
  const num = Number(value);
  if (isNaN(num) || !isFinite(num)) {
    return validationMessage.invalidNumber(SK.productivityValue);
  }
  if (num <= 0) {
    return validationMessage.greaterThan(SK.productivityValue, 0);
  }
  return undefined;
};

export const validateProductivityUnit: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SK.productivityUnit);
  }
  if (value.trim().length > PRODUCTIVITY_MAX_LENGTH.unit) {
    return validationMessage.maxLength(
      SK.productivityUnit,
      PRODUCTIVITY_MAX_LENGTH.unit,
    );
  }
  return undefined;
};

export const validateProductivityWorkingHoursPerDay: FieldValidator = (
  value,
) => {
  if (!value.trim()) {
    return validationMessage.required(SK.productivityWorkingHoursPerDay);
  }
  const num = Number(value);
  if (isNaN(num) || !isFinite(num)) {
    return validationMessage.invalidNumber(SK.productivityWorkingHoursPerDay);
  }
  if (num <= 0) {
    return validationMessage.greaterThan(SK.productivityWorkingHoursPerDay, 0);
  }
  if (num > 24) {
    return validationMessage.maxValue(SK.productivityWorkingHoursPerDay, 24);
  }
  return undefined;
};
