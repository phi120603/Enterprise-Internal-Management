import { type FieldValidator, type FieldValidatorMap } from "@/types";
import {
  type InvoiceFormData,
  INVOICE_MAX_LENGTH,
} from "../../entities/invoice";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const INVOICE = LOCALE_KEYS.accounting.invoice;

export const validatePartner: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(INVOICE.labels.partner);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(INVOICE.labels.partner);
  }

  if (value.length > INVOICE_MAX_LENGTH.partner) {
    return validationMessage.maxLength(
      INVOICE.labels.partner,
      INVOICE_MAX_LENGTH.partner,
    );
  }

  return undefined;
};

export const validateOrderCode: FieldValidator<InvoiceFormData["orderCode"]> = (
  value,
) => {
  if (!value) {
    return validationMessage.required(INVOICE.labels.orderCode);
  }

  return undefined;
};

export const validatePrice: FieldValidator<number> = (value) => {
  if (value <= 0) {
    return validationMessage.greaterThan(INVOICE.labels.amount, 0);
  }

  return undefined;
};

export const validateDueDate: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(INVOICE.labels.dueDate);
  }

  return undefined;
};

export const invoiceValidators: FieldValidatorMap<InvoiceFormData> = {
  partner: validatePartner,
  orderCode: validateOrderCode,
  price: validatePrice,
  dueDate: validateDueDate,
};
