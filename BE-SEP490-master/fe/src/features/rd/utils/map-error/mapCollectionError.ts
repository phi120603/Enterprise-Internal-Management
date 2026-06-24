import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const COLLECTION = LOCALE_KEYS.rd.collection;

/** Maps backend RD_DRAWING_* error codes returned by the server. */
function mapCollectionBackendCode(code?: string): string | undefined {
  switch (code) {
    case "RD_DRAWING_NOT_FOUND":
      return translateKey(COLLECTION.errors.notFound);
    case "RD_DRAWING_PLAN_NOT_FOUND":
      return translateKey(COLLECTION.errors.planNotFound);
    case "RD_DRAWING_ALREADY_EXISTS":
      return translateKey(COLLECTION.errors.duplicateName);
    default:
      return undefined;
  }
}

function mapCollectionValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(COLLECTION.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(COLLECTION.errors.duplicateName);

    default:
      return undefined;
  }
}

function mapCollectionMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(COLLECTION.errors.invalidData);
  }

  return undefined;
}

export function mapCreateCollectionError(err: unknown): string {
  const mapperError = mapCollectionMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapCollectionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapCollectionValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(COLLECTION.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(COLLECTION.errors.duplicateName);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(COLLECTION.errors.createFailed),
  );
}

export function mapUpdateCollectionError(err: unknown): string {
  const mapperError = mapCollectionMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapCollectionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapCollectionValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(COLLECTION.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(COLLECTION.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(COLLECTION.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(COLLECTION.errors.updateFailed),
  );
}

export function mapCollectionTableError(err: unknown): string {
  const mapperError = mapCollectionMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapCollectionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(COLLECTION.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(COLLECTION.errors.loadListFailed),
  );
}

export function mapCollectionDetailError(err: unknown): string {
  const mapperError = mapCollectionMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapCollectionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(COLLECTION.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(COLLECTION.errors.loadDetailFailed),
  );
}

export function mapCollectionExportError(err: unknown): string {
  const mapperError = mapCollectionMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(COLLECTION.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(COLLECTION.errors.exportFailed),
  );
}
