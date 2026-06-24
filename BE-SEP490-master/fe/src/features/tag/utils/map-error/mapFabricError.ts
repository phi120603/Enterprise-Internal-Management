import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const FABRIC = LOCALE_KEYS.tag.fabric;

/** Maps backend RD_FABRIC_* error codes returned by the server. */
function mapFabricBackendCode(code?: string): string | undefined {
  switch (code) {
    case "RD_FABRIC_NOT_FOUND":
      return translateKey(FABRIC.errors.notFound);
    case "RD_FABRIC_ALREADY_EXISTS":
      return translateKey(FABRIC.errors.alreadyExists);
    case "RD_FABRIC_RESOLVE_NO_SELECTION":
      return translateKey(FABRIC.errors.resolveNoSelection);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(FABRIC.errors.invalidData);
  }

  return undefined;
}

function mapFabricValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(FABRIC.errors.invalidName);

    case "INVALID_CODE":
      return translateKey(FABRIC.errors.invalidCode);

    case "DUPLICATE_CODE":
      return translateKey(FABRIC.errors.duplicateCode);

    case "INVALID_MATERIAL":
      return translateKey(FABRIC.errors.invalidMaterial);

    default:
      return undefined;
  }
}

export function mapCreateFabricError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapFabricBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapFabricValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(FABRIC.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(FABRIC.errors.duplicateCode);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(FABRIC.errors.createFailed),
  );
}

export function mapUpdateFabricError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapFabricBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapFabricValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(FABRIC.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(FABRIC.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(FABRIC.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(FABRIC.errors.updateFailed),
  );
}

export function mapFabricTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapFabricBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(FABRIC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(FABRIC.errors.loadListFailed),
  );
}

export function mapFabricDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapFabricBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(FABRIC.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(FABRIC.errors.loadDetailFailed),
  );
}

export function mapFabricExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(FABRIC.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(FABRIC.errors.exportFailed),
  );
}
