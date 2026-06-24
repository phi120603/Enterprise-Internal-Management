import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const TASK = LOCALE_KEYS.planning.task;

/** Maps backend PLAN_TASK_* error codes returned by the server. */
function mapTaskBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_TASK_NOT_FOUND":
      return translateKey(TASK.errors.notFound);
    case "PLAN_TASK_INVALID_DATE_RANGE":
      return translateKey(TASK.errors.invalidDateRange);
    case "PLAN_TASK_OUT_OF_PHASE_RANGE":
      return translateKey(TASK.errors.outsidePhaseRange);
    case "PLAN_TASK_EFFORT_MISSING_PLANNED_VALUE":
      return translateKey(TASK.errors.missingPlannedValue);
    case "PLAN_TASK_PLANNED_VALUE_MUST_BE_POSITIVE":
      return translateKey(TASK.errors.plannedValueMustBePositive);
    case "PLAN_TASK_QUANTITY_MISSING_PLANNED_QUANTITY":
      return translateKey(TASK.errors.missingPlannedQuantity);
    case "PLAN_TASK_PLANNED_QUANTITY_MUST_BE_POSITIVE":
      return translateKey(TASK.errors.plannedQuantityMustBePositive);
    case "PLAN_TASK_INVALID_TYPE":
      return translateKey(TASK.errors.invalidData);
    case "PLAN_TASK_USER_NOT_FOUND":
      return translateKey(TASK.errors.notFound);
    case "PLAN_TASK_USER_INACTIVE":
      return translateKey(TASK.errors.userInactive);
    case "PLAN_PHASE_NOT_FOUND":
      return translateKey(TASK.errors.notFound);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(TASK.errors.invalidData);
  }

  return undefined;
}

function mapTaskValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(TASK.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(TASK.errors.duplicateName);

    default:
      return undefined;
  }
}

export function mapCreateTaskError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapTaskBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapTaskValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(TASK.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(TASK.errors.createFailed),
  );
}

export function mapUpdateTaskError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapTaskBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapTaskValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(TASK.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(TASK.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(TASK.errors.updateFailed),
  );
}

export function mapTaskListError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapTaskBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(TASK.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(TASK.errors.loadListFailed),
  );
}

export function mapTaskDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapTaskBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(TASK.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(TASK.errors.loadDetailFailed),
  );
}

export function mapTaskExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  return mapApiErrorWithFallback(
    apiError,
    translateKey(TASK.errors.exportFailed),
  );
}
