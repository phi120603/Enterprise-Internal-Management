import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";
import { mapSharedApplicationBackendCode } from "./mapSharedApplicationError";

const RECORD = LOCALE_KEYS.application.record;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(RECORD.errors.invalidData);
  }

  return undefined;
}

function mapRecordValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(RECORD.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(RECORD.errors.duplicateName);

    default:
      return undefined;
  }
}

function mapRecordBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_RECORD_NOT_FOUND":
      return translateKey(RECORD.errors.notFound);

    case "APP_RECORD_SKETCH_NOT_FOUND":
      return translateKey(RECORD.errors.sketchNotFound);

    case "APP_RECORD_VENDOR_INVALID_TYPE":
      return translateKey(RECORD.errors.vendorInvalidType);

    case "APP_RECORD_VENDOR_NOT_SUBCONTRACTOR":
      return translateKey(RECORD.errors.vendorNotSubcontractor);

    case "APP_RECORD_SUBCONTRACTOR_NOT_FOUND":
      return translateKey(RECORD.errors.subcontractorNotFound);

    case "APP_RECORD_SUBCONTRACTOR_NAME_EMPTY":
      return translateKey(RECORD.errors.subcontractorNameEmpty);

    case "APP_RECORD_VENDOR_NOT_SUPPLIER":
      return translateKey(RECORD.errors.vendorNotSupplier);

    case "APP_RECORD_SUPPLIER_NOT_FOUND":
      return translateKey(RECORD.errors.supplierNotFound);

    case "APP_RECORD_SUPPLIER_NAME_EMPTY":
      return translateKey(RECORD.errors.supplierNameEmpty);
    case "APP_RECORD_NO_APPLICATION":
      return translateKey(RECORD.errors.noApplication);
    case "APP_RECORD_NO_ITEM_IN_CATEGORY":
      return translateKey(RECORD.errors.noItemInCategory);
    case "APP_RECORD_VENDOR_NOT_ACTIVE":
      return translateKey(RECORD.errors.vendorNotActive);
    case "APP_RECORD_OUTBOUND_NOTE_NOT_FOUND":
      return translateKey(RECORD.errors.outboundNoteNotFound);
    case "APP_RECORD_OUTBOUND_NOTE_NOT_PRODUCT_CATEGORY":
      return translateKey(RECORD.errors.outboundNoteNotProductCategory);
    case "APP_RECORD_OUTBOUND_NOTE_WRONG_CATEGORY":
      return translateKey(RECORD.errors.outboundNoteWrongCategory);
    case "APP_RECORD_OUTBOUND_NOTE_ALREADY_USED":
      return translateKey(RECORD.errors.outboundNoteWrongCategory);
    case "APP_RECORD_OUTBOUND_NOTE_NOT_APPROVED":
      return translateKey(RECORD.errors.outboundNoteNotApproved);

    default:
      return undefined;
  }
}

export function mapCreateRecordError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapRecordBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapRecordValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(RECORD.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(RECORD.errors.createFailed),
  );
}

export function mapRecordTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapRecordBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(RECORD.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(RECORD.errors.loadListFailed),
  );
}

export function mapRecordDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapRecordBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(RECORD.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(RECORD.errors.loadDetailFailed),
  );
}

export function mapRecordExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  return mapApiErrorWithFallback(
    apiError,
    translateKey(RECORD.errors.exportFailed),
  );
}
