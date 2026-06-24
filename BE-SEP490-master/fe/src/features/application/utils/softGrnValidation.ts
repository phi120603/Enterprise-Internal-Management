import {
  type FieldValidator,
  type FieldValidatorMap,
  type FieldErrors,
} from "@/types";
import {
  type SoftGrnFormData,
  type SoftGrnItemFormData,
  SOFT_GRN_MAX_LENGTH,
} from "../entities/soft-grn";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";
import { translateKey } from "@/lib";

const GRN = LOCALE_KEYS.application.softGrn;

export const validateSoftGrnTitle: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.title);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(GRN.labels.title);
  }

  if (value.length > SOFT_GRN_MAX_LENGTH.title) {
    return validationMessage.maxLength(
      GRN.labels.title,
      SOFT_GRN_MAX_LENGTH.title,
    );
  }

  return undefined;
};

export const validateSoftGrnRecord: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.record);
  }

  return undefined;
};

export const validateSoftGrnItems = (value: SoftGrnItemFormData[]) => {
  if (!value || value.length === 0) {
    return translateKey(LOCALE_KEYS.application.softGrn.errors.invalidItems);
  }
  return undefined;
};

export function validateSoftGrnPair(
  form: Pick<SoftGrnFormData, "recordId" | "replacementOrderId">,
): FieldErrors<SoftGrnFormData> {
  const hasRecord = Boolean(form.recordId?.trim());
  const hasReplacementOrder = Boolean(form.replacementOrderId?.trim());
  if (!hasRecord && !hasReplacementOrder) {
    return {
      recordId: validationMessage.required(GRN.labels.record),
      replacementOrderId: validationMessage.required(
        GRN.labels.replacementOrder,
      ),
    };
  }
  return {};
}

export const softGrnValidators: FieldValidatorMap<SoftGrnFormData> = {
  title: validateSoftGrnTitle,
};

// ── Item-level validators ─────────────────────────────────────────────────────

export const validateSoftGrnItemCode: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.items);
  }

  return undefined;
};

export const validateSoftGrnItemName: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.items);
  }

  return undefined;
};

export const validateSoftGrnItemSkuCode: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.items);
  }

  return undefined;
};

export const validateSoftGrnItemWarehouse: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(GRN.labels.items);
  }

  return undefined;
};

export const validateSoftGrnItemFabric: FieldValidator<string | undefined> = (
  value,
) => {
  // Optional field - can be undefined for product items that use sketch instead
  if (value === undefined || value === null) {
    return undefined;
  }

  if (!value.toString().trim()) {
    return validationMessage.required(GRN.labels.fabricCategorySketch);
  }

  return undefined;
};

export const validateSoftGrnItemQuantity: FieldValidator<number> = (value) => {
  if (value === undefined || value === null || isNaN(Number(value))) {
    return validationMessage.required(GRN.labels.importedQuantity);
  }

  if (Number(value) <= 0) {
    return validationMessage.greaterThan(GRN.labels.importedQuantity, 0);
  }

  return undefined;
};

export const validateSoftGrnItemUnitPrice: FieldValidator<number> = (value) => {
  if (value === undefined || value === null || isNaN(Number(value))) {
    return validationMessage.required(GRN.labels.unitPrice);
  }

  if (Number(value) <= 0) {
    return validationMessage.greaterThan(GRN.labels.unitPrice, 0);
  }

  return undefined;
};

export const softGrnItemValidators: FieldValidatorMap<SoftGrnItemFormData> = {
  code: validateSoftGrnItemCode,
  name: validateSoftGrnItemName,
  skuCode: validateSoftGrnItemSkuCode,
  warehouseId: validateSoftGrnItemWarehouse,
  fabricCategorySketchId: validateSoftGrnItemFabric,
  importedQuantity: validateSoftGrnItemQuantity,
  unitPrice: validateSoftGrnItemUnitPrice,
};
