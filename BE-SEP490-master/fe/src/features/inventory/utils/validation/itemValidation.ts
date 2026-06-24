import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type ItemFormData, ITEM_MAX_LENGTH } from "@/entities/item";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const ITEM = LOCALE_KEYS.inventory.item;

export const validateItemName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(ITEM.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(ITEM.labels.name);
  }

  if (value.length > ITEM_MAX_LENGTH.name) {
    return validationMessage.maxLength(ITEM.labels.name, ITEM_MAX_LENGTH.name);
  }

  return undefined;
};

export const validateItemCode: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(ITEM.labels.code);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(ITEM.labels.code);
  }

  if (value.length > ITEM_MAX_LENGTH.code) {
    return validationMessage.maxLength(ITEM.labels.code, ITEM_MAX_LENGTH.code);
  }

  return undefined;
};

export const validateItemSkuCode: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(ITEM.labels.skuCode);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(ITEM.labels.skuCode);
  }

  if (value.length > ITEM_MAX_LENGTH.skuCode) {
    return validationMessage.maxLength(
      ITEM.labels.skuCode,
      ITEM_MAX_LENGTH.skuCode,
    );
  }

  return undefined;
};

export const validateItemDescription: FieldValidator = (value) => {
  const normalizedValue = typeof value === "string" ? value : "";

  if (!normalizedValue.trim()) {
    return validationMessage.required(ITEM.labels.description);
  }

  if (normalizedValue.length > ITEM_MAX_LENGTH.description) {
    return validationMessage.maxLength(
      ITEM.labels.description,
      ITEM_MAX_LENGTH.description,
    );
  }

  return undefined;
};

export const itemValidators: FieldValidatorMap<ItemFormData> = {
  code: validateItemCode,
  name: validateItemName,
  skuCode: validateItemSkuCode,
  description: validateItemDescription,
};
