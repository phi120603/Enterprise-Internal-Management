import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const PHASE = LOCALE_KEYS.planning.phase;

/** Maps backend PLAN_PHASE_* error codes returned by the server. */
function mapPhaseBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_PHASE_NOT_FOUND":
      return translateKey(PHASE.errors.notFound);
    case "PLAN_PHASE_INVALID_DATE_RANGE":
      return translateKey(PHASE.errors.invalidDateRange);
    case "PLAN_PHASE_OUT_OF_PLAN_RANGE":
      return translateKey(PHASE.errors.outsidePlanRange);
    case "PLAN_NOT_FOUND":
      return translateKey(PHASE.errors.notFound);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(PHASE.errors.invalidData);
  }

  return undefined;
}

function mapPhaseValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(PHASE.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(PHASE.errors.duplicateName);

    default:
      return undefined;
  }
}

export function mapCreatePhaseError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPhaseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapPhaseValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PHASE.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PHASE.errors.createFailed),
  );
}

export function mapUpdatePhaseError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPhaseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapPhaseValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PHASE.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PHASE.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PHASE.errors.updateFailed),
  );
}

export function mapPhaseDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPhaseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PHASE.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PHASE.errors.loadDetailFailed),
  );
}

export function mapPhaseExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PHASE.errors.exportFailed),
  );
}
