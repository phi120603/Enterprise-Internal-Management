import {
  type FieldErrors,
  type FieldValidator,
  type FieldValidatorMap,
} from "@/types";
import {
  type FabricFormData,
  type FabricImportFileRow,
  FABRIC_MAX_LENGTH,
} from "../../entities/fabric";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const FABRIC = LOCALE_KEYS.tag.fabric;

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(FABRIC.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(FABRIC.labels.name);
  }

  if (value.length > FABRIC_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      FABRIC.labels.name,
      FABRIC_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateCode: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(FABRIC.labels.code);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(FABRIC.labels.code);
  }

  if (value.length > FABRIC_MAX_LENGTH.code) {
    return validationMessage.maxLength(
      FABRIC.labels.code,
      FABRIC_MAX_LENGTH.code,
    );
  }

  return undefined;
};

export const validateMaterial: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(FABRIC.labels.material);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(FABRIC.labels.material);
  }

  if (value.length > FABRIC_MAX_LENGTH.material) {
    return validationMessage.maxLength(
      FABRIC.labels.material,
      FABRIC_MAX_LENGTH.material,
    );
  }

  return undefined;
};

export const validateNote: FieldValidator = (value) => {
  if (value.length > FABRIC_MAX_LENGTH.note) {
    return validationMessage.maxLength(
      FABRIC.labels.notes,
      FABRIC_MAX_LENGTH.note,
    );
  }

  return undefined;
};

export const fabricValidators: FieldValidatorMap<FabricFormData> = {
  name: validateName,
  code: validateCode,
  material: validateMaterial,
  note: validateNote,
};

const FABRIC_IMPORT_FILE_FIELDS: (keyof FabricImportFileRow)[] = [
  "name",
  "code",
  "material",
  "note",
];

export function validateFabricFileRow(
  data: FabricImportFileRow,
): FieldErrors<FabricImportFileRow> {
  const errors: FieldErrors<FabricImportFileRow> = {};

  for (const field of FABRIC_IMPORT_FILE_FIELDS) {
    const validator = fabricValidators[field];
    if (!validator) continue;

    const error = validator(String(data[field] ?? ""));
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
