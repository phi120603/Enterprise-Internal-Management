import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type UncFormData, UNC_MAX_LENGTH } from "../../entities/unc";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const UNC = LOCALE_KEYS.accounting.unc;

export const validateCode: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(UNC.labels.code);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(UNC.labels.code);
  }

  if (value.length > UNC_MAX_LENGTH.code) {
    return validationMessage.maxLength(UNC.labels.code, UNC_MAX_LENGTH.code);
  }

  return undefined;
};

export const validateAmount: FieldValidator<number> = (value) => {
  if (value <= 0) {
    return validationMessage.greaterThan(UNC.labels.amount, 0);
  }

  return undefined;
};

export const validateProcessedDate: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(UNC.labels.processedDate);
  }

  return undefined;
};

export const uncValidators: FieldValidatorMap<UncFormData> = {
  code: validateCode,
  amount: validateAmount,
  processedDate: validateProcessedDate,
};
