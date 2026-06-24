import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const INVOICE = LOCALE_KEYS.accounting.invoice;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(INVOICE.errors.invalidData);
  }

  return undefined;
}

function mapInvoiceValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_PARTNER":
      return translateKey(INVOICE.errors.invalidPartner);

    case "INVALID_ORDER_CODE":
      return translateKey(INVOICE.errors.invalidOrderCode);

    case "INVALID_AMOUNT":
      return translateKey(INVOICE.errors.invalidAmount);

    case "INVALID_DUE_DATE":
      return translateKey(INVOICE.errors.invalidDueDate);

    default:
      return undefined;
  }
}

export function mapCreateInvoiceError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapInvoiceValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(INVOICE.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(INVOICE.errors.duplicateInvoice);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(INVOICE.errors.createFailed),
  );
}

export function mapUpdateInvoiceError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapInvoiceValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(INVOICE.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(INVOICE.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(INVOICE.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(INVOICE.errors.updateFailed),
  );
}

export function mapInvoiceTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(INVOICE.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(INVOICE.errors.loadListFailed),
  );
}

export function mapInvoiceDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(INVOICE.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(INVOICE.errors.loadDetailFailed),
  );
}

export function mapInvoiceExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(INVOICE.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(INVOICE.errors.exportFailed),
  );
}
