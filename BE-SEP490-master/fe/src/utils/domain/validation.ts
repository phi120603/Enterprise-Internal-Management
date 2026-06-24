import { type FieldValidator, type FieldValidatorMap } from "@/types";
import {
  type VendorFormData,
  VENDOR_MAX_LENGTH,
  VENDOR_STATUS,
  VENDOR_TYPE,
} from "@/entities/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  isValidPhoneDigits,
  isValidNoSpecialChars,
  validationMessage,
} from "@/utils";

const VENDOR = LOCALE_KEYS.bod.vendor;

export const validateVendorName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(VENDOR.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(VENDOR.labels.name);
  }

  if (value.length > VENDOR_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      VENDOR.labels.name,
      VENDOR_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateVendorAddress: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(VENDOR.labels.address);
  }

  if (value.length > VENDOR_MAX_LENGTH.address) {
    return validationMessage.maxLength(
      VENDOR.labels.address,
      VENDOR_MAX_LENGTH.address,
    );
  }

  return undefined;
};

export const validateVendorPhone: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(VENDOR.labels.phone);
  }

  if (!isValidPhoneDigits(value)) {
    return validationMessage.invalidPhone(VENDOR.labels.phone);
  }

  if (value.length > VENDOR_MAX_LENGTH.phone) {
    return validationMessage.maxLength(
      VENDOR.labels.phone,
      VENDOR_MAX_LENGTH.phone,
    );
  }

  return undefined;
};

export const validateVendorStatus: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(VENDOR.labels.status);
  }

  if (
    !Object.values(VENDOR_STATUS).includes(
      value as (typeof VENDOR_STATUS)[keyof typeof VENDOR_STATUS],
    )
  ) {
    return translateKey(VENDOR.errors.invalidStatus);
  }

  return undefined;
};

export const validateVendorType: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(VENDOR.labels.type);
  }

  if (
    !Object.values(VENDOR_TYPE).includes(
      value as (typeof VENDOR_TYPE)[keyof typeof VENDOR_TYPE],
    )
  ) {
    return translateKey(VENDOR.errors.invalidType);
  }

  return undefined;
};

export const vendorValidators: FieldValidatorMap<VendorFormData> = {
  name: validateVendorName,
  address: validateVendorAddress,
  phone: validateVendorPhone,
  status: validateVendorStatus,
  type: validateVendorType,
};

/** Validators for the required vendor fields used in inline create forms. */
export const vendorFormFieldValidators: FieldValidatorMap<VendorFormData> = {
  name: validateVendorName,
  address: validateVendorAddress,
  phone: validateVendorPhone,
};
