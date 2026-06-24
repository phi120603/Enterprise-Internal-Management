import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import { LOCALE_KEYS } from "@/locales";
import { validationMessage } from "@/utils";

const SKETCH = LOCALE_KEYS.rd.sketch;

export type FabricCategorySketchRowErrors = Partial<
  Record<keyof FabricCategorySketchRow, string>
>;

export type FabricCategorySketchRowTouched = Partial<
  Record<keyof FabricCategorySketchRow, boolean>
>;

export const validateFabricCategoryId: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.fabricCategory);
  }

  return undefined;
};

export const validateQuantity: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.quantity);
  }

  const num = parseFloat(value);
  if (isNaN(num)) {
    return validationMessage.invalidNumber(SKETCH.labels.quantity);
  }

  if (num <= 0) {
    return validationMessage.greaterThan(SKETCH.labels.quantity, 0);
  }

  return undefined;
};

export const validateUnit: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(SKETCH.labels.unit);
  }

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

export const fabricCategorySketchValidators: FieldValidatorMap<FabricCategorySketchRow> =
  {
    fabricCategoryId: validateFabricCategoryId,
    quantity: validateQuantity,
    unit: validateUnit,
    qualify: validateQualify,
  };

const FABRIC_CATEGORY_SKETCH_ROW_FIELDS: (keyof FabricCategorySketchRow)[] = [
  "fabricCategoryId",
  "quantity",
  "unit",
  "qualify",
];

export function validateFabricSketchRow(
  row: FabricCategorySketchRow,
): FabricCategorySketchRowErrors {
  const errors: FabricCategorySketchRowErrors = {};

  for (const field of FABRIC_CATEGORY_SKETCH_ROW_FIELDS) {
    const validator = fabricCategorySketchValidators[field];
    if (!validator) continue;

    const error = validator(String(row[field] ?? ""));
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
