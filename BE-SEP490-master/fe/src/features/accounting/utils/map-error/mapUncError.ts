import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const UNC = LOCALE_KEYS.accounting.unc;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(UNC.errors.invalidData);
  }

  return undefined;
}

function mapUncValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_UNC_CODE":
      return translateKey(UNC.errors.invalidUncCode);

    case "DUPLICATE_UNC_CODE":
      return translateKey(UNC.errors.duplicateUncCode);

    case "INVALID_AMOUNT":
      return translateKey(UNC.errors.invalidAmount);

    case "INVALID_PROCESSED_DATE":
      return translateKey(UNC.errors.invalidProcessedDate);

    default:
      return undefined;
  }
}

export function mapCreateUncError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapUncValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(UNC.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(UNC.errors.duplicateUncCode);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(UNC.errors.createFailed),
  );
}

export function mapUpdateUncError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapUncValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(UNC.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(UNC.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(UNC.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(UNC.errors.updateFailed),
  );
}

export function mapUncTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(UNC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(UNC.errors.loadListFailed),
  );
}

export function mapUncDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(UNC.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(UNC.errors.loadDetailFailed),
  );
}

export function mapUncExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(UNC.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(UNC.errors.exportFailed),
  );
}
