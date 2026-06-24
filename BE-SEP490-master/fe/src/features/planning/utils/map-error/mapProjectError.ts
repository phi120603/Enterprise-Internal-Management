import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const PROJECT = LOCALE_KEYS.planning.project;

/** Maps backend PLAN_PROJECT_* error codes returned by the server. */
function mapProjectBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_PROJECT_NOT_FOUND":
      return translateKey(PROJECT.errors.notFound);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(PROJECT.errors.invalidData);
  }

  return undefined;
}

function mapProjectValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(PROJECT.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(PROJECT.errors.duplicateName);

    default:
      return undefined;
  }
}

export function mapCreateProjectError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProjectBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapProjectValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PROJECT.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PROJECT.errors.createFailed),
  );
}

export function mapUpdateProjectError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProjectBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapProjectValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PROJECT.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PROJECT.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PROJECT.errors.updateFailed),
  );
}

export function mapProjectTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProjectBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PROJECT.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PROJECT.errors.loadListFailed),
  );
}

export function mapProjectDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProjectBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PROJECT.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PROJECT.errors.loadDetailFailed),
  );
}

export function mapProjectExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PROJECT.errors.exportFailed),
  );
}
