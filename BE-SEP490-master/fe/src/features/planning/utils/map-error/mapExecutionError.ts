import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  mapApiErrorWithFallback,
  toApiError,
} from "@/utils";

const EXECUTION = LOCALE_KEYS.planning.execution;

/** Maps backend PLAN_EXECUTION_* error codes returned by the server. */
function mapExecutionBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_TASK_NOT_FOUND":
      return translateKey(EXECUTION.errors.notFound);
    case "PLAN_EXECUTION_PROGRESS_CANNOT_DECREASE":
      return translateKey(EXECUTION.errors.progressCannotDecrease);
    case "PLAN_EXECUTION_INVALID_PROGRESS_RANGE":
      return translateKey(EXECUTION.errors.invalidProgressRange);
    case "PLAN_EXECUTION_TASK_COMPLETED":
      return translateKey(EXECUTION.errors.taskCompletedNoExecution);
    case "PLAN_EXECUTION_INVALID_DATE_RANGE":
      return translateKey(EXECUTION.errors.invalidDateRange);
    case "PLAN_EXECUTION_CANNOT_START_BEFORE_TASK":
      return translateKey(EXECUTION.errors.startBeforeTaskStart);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(EXECUTION.errors.invalidData);
  }

  return undefined;
}

export function mapCreateExecutionError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapExecutionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    return translateKey(EXECUTION.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(EXECUTION.errors.createFailed),
  );
}

export function mapUpdateExecutionError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapExecutionBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    return translateKey(EXECUTION.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(EXECUTION.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(EXECUTION.errors.updateFailed),
  );
}
