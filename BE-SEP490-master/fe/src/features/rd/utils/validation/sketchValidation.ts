import {
  type FieldErrors,
  type FieldValidator,
  type FieldValidatorMap,
} from "@/types";
import {
  type SketchFormData,
  type SketchImportFileRow,
  SKETCH_MAX_LENGTH,
} from "@/entities/sketch";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const SKETCH = LOCALE_KEYS.rd.sketch;
const SKETCH_IMPORT_FILE_FIELDS: (keyof SketchImportFileRow)[] = [
  "name",
  "type",
  "qualify",
  "note",
];

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(SKETCH.labels.name);
  }

  if (value.length > SKETCH_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      SKETCH.labels.name,
      SKETCH_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateType: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.type);
  }

  return undefined;
};

export const validateNote: FieldValidator = (_value) => {
  // Note is optional.
  return undefined;
};

export const validateQualify: FieldValidator = (value) => {
  const plainText = value
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .trim();

  if (!plainText) {
    return validationMessage.richTextRequired(SKETCH.labels.qualify);
  }

  return undefined;
};

export const validateDraftId: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.draft);
  }

  return undefined;
};

export const sketchValidators: FieldValidatorMap<SketchFormData> = {
  name: validateName,
  type: validateType,
  qualify: validateQualify,
  note: validateNote,
  draftId: validateDraftId,
};

export function validateSketchFileRow(
  data: SketchImportFileRow,
): FieldErrors<SketchImportFileRow> {
  const errors: FieldErrors<SketchImportFileRow> = {};

  for (const field of SKETCH_IMPORT_FILE_FIELDS) {
    const validator = sketchValidators[field];
    if (!validator) continue;

    const error = validator(String(data[field] ?? ""));
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
