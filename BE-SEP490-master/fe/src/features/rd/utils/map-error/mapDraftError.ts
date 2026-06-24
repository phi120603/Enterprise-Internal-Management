import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const DRAFT = LOCALE_KEYS.rd.draft;

/** Maps backend RD_DRAFT_* error codes returned by the server. */
function mapDraftBackendCode(code?: string): string | undefined {
  switch (code) {
    case "RD_DRAFT_NOT_FOUND":
      return translateKey(DRAFT.errors.notFound);
    case "RD_DRAFT_COLLECTION_NOT_FOUND":
      return translateKey(DRAFT.errors.invalidCollection);
    case "RD_DRAFT_EDIT_NOT_ALLOWED":
      return translateKey(DRAFT.errors.cannotEdit);
    default:
      return undefined;
  }
}

function mapDraftValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(DRAFT.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(DRAFT.errors.duplicateName);

    case "INVALID_COLLECTION":
      return translateKey(DRAFT.errors.invalidCollection);

    case "INVALID_DESCRIPTION":
      return translateKey(DRAFT.errors.invalidDescription);

    default:
      return undefined;
  }
}

function mapDraftMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(DRAFT.errors.invalidData);
  }

  return undefined;
}

export function mapCreateDraftError(err: unknown): string {
  const mapperError = mapDraftMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDraftBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapDraftValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(DRAFT.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(DRAFT.errors.duplicateName);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DRAFT.errors.createFailed),
  );
}

export function mapUpdateDraftError(err: unknown): string {
  const mapperError = mapDraftMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDraftBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapDraftValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(DRAFT.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DRAFT.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(DRAFT.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DRAFT.errors.updateFailed),
  );
}

export function mapDraftTableError(err: unknown): string {
  const mapperError = mapDraftMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDraftBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DRAFT.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DRAFT.errors.loadListFailed),
  );
}

export function mapDraftDetailError(err: unknown): string {
  const mapperError = mapDraftMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDraftBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DRAFT.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DRAFT.errors.loadDetailFailed),
  );
}

export function mapDraftExportError(err: unknown): string {
  const mapperError = mapDraftMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(DRAFT.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DRAFT.errors.exportFailed),
  );
}
