import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { stripHtmlTags } from "@/lib";
import { isValidNoSpecialChars, validationMessage } from "@/utils";
import {
  type RecordFormData,
  type RecordVendorFormData,
  RECORD_MAX_LENGTH,
} from "../entities/record";
import {
  validateVendorName,
  validateVendorAddress,
  validateVendorPhone,
} from "@/utils/domain/validation";

const APP = LOCALE_KEYS.application;

export const validateComment: FieldValidator = (comment) => {
  if (!comment || stripHtmlTags(comment).trim() === "") {
    return validationMessage.required(APP.labels.comment);
  }

  return undefined;
};

const RECORD = APP.record;

export const validateRecordType: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(RECORD.labels.type);
  }
  return undefined;
};

export const validateRecordItemCategory: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(RECORD.labels.itemCategory);
  }
  return undefined;
};

export const validateRecordName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(RECORD.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(RECORD.labels.name);
  }

  if (value.length > RECORD_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      RECORD.labels.name,
      RECORD_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateRecordVendor: FieldValidator<RecordVendorFormData> = (
  vendor,
) => {
  // Existing vendor selected
  if (typeof vendor.id === "string" && vendor.id.trim() !== "")
    return undefined;

  // Nothing selected yet
  if (vendor.id === undefined) {
    return validationMessage.required(RECORD.labels.vendor);
  }

  // Creating new vendor (id === null) â€” validate required fields
  return (
    validateVendorName(vendor.name) ??
    validateVendorAddress(vendor.address) ??
    validateVendorPhone(vendor.phone)
  );
};

export const validateRecordTechnicalSketch: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(RECORD.labels.technicalSketch);
  }
  return undefined;
};

export const validateRecordPaymentAmount: FieldValidator<number> = (value) => {
  if (value === undefined || value === null || isNaN(value)) {
    return validationMessage.required(RECORD.labels.paymentAmount);
  }
  if (value < 0) {
    return validationMessage.greaterThan(RECORD.labels.paymentAmount, 0);
  }
  if (value === 0) {
    return validationMessage.greaterThan(RECORD.labels.paymentAmount, 0);
  }
  return undefined;
};

export const recordValidators: FieldValidatorMap<RecordFormData> = {
  type: validateRecordType,
  itemCategory: validateRecordItemCategory,
  name: validateRecordName,
  vendor: validateRecordVendor,
  technicalSketchId: validateRecordTechnicalSketch,
  paymentAmount: validateRecordPaymentAmount,
};
