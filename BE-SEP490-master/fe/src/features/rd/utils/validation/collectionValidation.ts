import {
  type FieldErrors,
  type FieldValidator,
  type FieldValidatorMap,
} from "@/types";
import {
  type CollectionFormData,
  type CollectionImportFileRow,
  COLLECTION_MAX_LENGTH,
} from "@/entities/collection";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const COLLECTION = LOCALE_KEYS.rd.collection;

const COLLECTION_IMPORT_FILE_FIELDS: (keyof CollectionImportFileRow)[] = [
  "name",
  "code",
];

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(COLLECTION.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(COLLECTION.labels.name);
  }

  if (value.length > COLLECTION_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      COLLECTION.labels.name,
      COLLECTION_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateCode: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(COLLECTION.labels.code);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(COLLECTION.labels.code);
  }

  if (value.length > COLLECTION_MAX_LENGTH.code) {
    return validationMessage.maxLength(
      COLLECTION.labels.code,
      COLLECTION_MAX_LENGTH.code,
    );
  }

  return undefined;
};

export const validatePlanId: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(COLLECTION.labels.plan);
  }

  return undefined;
};

export const collectionValidators: FieldValidatorMap<CollectionFormData> = {
  planId: validatePlanId,
  name: validateName,
  code: validateCode,
};

export function validateCollectionFileRow(
  data: CollectionImportFileRow,
): FieldErrors<CollectionImportFileRow> {
  const errors: FieldErrors<CollectionImportFileRow> = {};

  for (const field of COLLECTION_IMPORT_FILE_FIELDS) {
    const validator = collectionValidators[field];
    if (!validator) continue;

    const error = validator(String(data[field] ?? ""));
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
