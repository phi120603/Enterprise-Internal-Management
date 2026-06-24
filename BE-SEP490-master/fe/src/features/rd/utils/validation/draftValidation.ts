import {
  type FieldErrors,
  type FieldValidator,
  type FieldValidatorMap,
} from "@/types";
import {
  type DraftFormData,
  type DraftImportFileRow,
  DRAFT_MAX_LENGTH,
} from "@/entities/draft";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const DRAFT = LOCALE_KEYS.rd.draft;
const DRAFT_IMPORT_FILE_FIELDS: (keyof DraftImportFileRow)[] = [
  "collectionId",
  "name",
  "description",
];

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(DRAFT.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(DRAFT.labels.name);
  }

  if (value.length > DRAFT_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      DRAFT.labels.name,
      DRAFT_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateCollectionId: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(DRAFT.labels.collection);
  }

  return undefined;
};

export const validateDescription: FieldValidator = (_value) => {
  return undefined;
};

export const draftValidators: FieldValidatorMap<DraftFormData> = {
  collectionId: validateCollectionId,
  name: validateName,
  description: validateDescription,
};

export function validateDraftFileRow(
  data: DraftImportFileRow,
): FieldErrors<DraftImportFileRow> {
  const errors: FieldErrors<DraftImportFileRow> = {};

  for (const field of DRAFT_IMPORT_FILE_FIELDS) {
    const validator = draftValidators[field];
    if (!validator) continue;

    const error = validator(String(data[field] ?? ""));
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
