import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const VENDOR = LOCALE_KEYS.bod.vendor;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(VENDOR.errors.invalidData);
  }

  return undefined;
}

function mapVendorValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(VENDOR.errors.invalidName);

    case "INVALID_ADDRESS":
      return translateKey(VENDOR.errors.invalidAddress);

    case "INVALID_PHONE":
      return translateKey(VENDOR.errors.invalidPhone);

    case "INVALID_STATUS":
      return translateKey(VENDOR.errors.invalidStatus);

    case "INVALID_TYPE":
      return translateKey(VENDOR.errors.invalidType);

    default:
      return undefined;
  }
}

function mapVendorValidationMessage(message?: string): string | undefined {
  const normalized = message?.trim().toLowerCase();
  if (!normalized) {
    return undefined;
  }

  // Backend BodVendorController strict enum parse errors.
  if (
    normalized.includes("type") &&
    normalized.includes("subcontractor") &&
    normalized.includes("supplier")
  ) {
    return translateKey(VENDOR.errors.invalidType);
  }

  if (
    normalized.includes("status") &&
    normalized.includes("active") &&
    normalized.includes("inactive")
  ) {
    return translateKey(VENDOR.errors.invalidStatus);
  }

  return undefined;
}

function mapVendorBackendCode(code?: string): string | undefined {
  switch (code) {
    case "BOD_VENDOR_NOT_FOUND":
      return translateKey(VENDOR.errors.notFound);

    case "BOD_PARTNER_NOT_FOUND":
      return translateKey(VENDOR.errors.partnerNotFound);

    default:
      return undefined;
  }
}

export function mapCreateVendorError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapVendorBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation =
      mapVendorValidationError(apiError.code) ??
      mapVendorValidationMessage(apiError.message);
    if (validation) return validation;

    return translateKey(VENDOR.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(VENDOR.errors.createFailed),
  );
}

export function mapUpdateVendorError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapVendorBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation =
      mapVendorValidationError(apiError.code) ??
      mapVendorValidationMessage(apiError.message);
    if (validation) return validation;

    return translateKey(VENDOR.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(VENDOR.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(VENDOR.errors.updateFailed),
  );
}

export function mapUpdateVendorStatusWarningCode(
  code?: string | null,
): string | undefined {
  switch (code) {
    case "STATUS_UPDATE_PERMISSION_DENIED":
      return translateKey(VENDOR.errors.statusUpdatePermissionDenied);

    case "STATUS_UPDATE_HAS_ACTIVE_RECORDS":
    case "STATUS_UPDATE_ACTIVE_RECORDS_FORBIDDEN":
      return translateKey(VENDOR.errors.statusUpdateHasActiveRecords);

    case "STATUS_UPDATE_MISSING_TARGET":
      return translateKey(VENDOR.errors.statusUpdateMissingTarget);

    default:
      return undefined;
  }
}

export function mapVendorTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(VENDOR.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(VENDOR.errors.loadListFailed),
  );
}

export function mapVendorDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(VENDOR.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(VENDOR.errors.loadDetailFailed),
  );
}

export function mapVendorExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(VENDOR.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(VENDOR.errors.exportFailed),
  );
}
