import { type FieldValidator, type FieldValidatorMap } from "@/types";
import {
  type WarehouseFormData,
  WAREHOUSE_MAX_LENGTH,
} from "@/entities/warehouse";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const WAREHOUSE = LOCALE_KEYS.inventory.warehouse;

export const validateWarehouseName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(WAREHOUSE.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(WAREHOUSE.labels.name);
  }

  if (value.length > WAREHOUSE_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      WAREHOUSE.labels.name,
      WAREHOUSE_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateWarehouseDescription: FieldValidator = (value) => {
  if (value && value.length > WAREHOUSE_MAX_LENGTH.description) {
    return validationMessage.maxLength(
      WAREHOUSE.labels.description,
      WAREHOUSE_MAX_LENGTH.description,
    );
  }

  return undefined;
};

export const warehouseValidators: FieldValidatorMap<WarehouseFormData> = {
  name: validateWarehouseName,
  description: validateWarehouseDescription,
};
