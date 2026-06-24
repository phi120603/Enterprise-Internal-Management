import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const PLAN = LOCALE_KEYS.planning.plan;

/** Maps backend PLAN_* error codes returned by the server. */
function mapPlanBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_NOT_FOUND":
      return translateKey(PLAN.errors.notFound);
    case "PLAN_INVALID_DATE_RANGE":
      return translateKey(PLAN.errors.invalidDateRange);
    case "PLAN_PRODUCTION_START_BEFORE_DESIGN_END":
      return translateKey(PLAN.errors.productionStartAfterDesignDue);
    case "PLAN_NO_BUDGET":
      return translateKey(PLAN.errors.noBudget);
    case "PLAN_NO_MATERIALS":
      return translateKey(PLAN.errors.noMaterials);
    case "PLAN_INVALID_TYPE":
      return translateKey(PLAN.errors.invalidType);
    case "PLAN_DESIGN_PLAN_ALREADY_EXISTS":
      return translateKey(PLAN.errors.designPlanAlreadyExists);
    case "PLAN_DESIGN_PLAN_ID_MISSING":
      return translateKey(PLAN.errors.designPlanIdMissing);
    case "PLAN_PRODUCTION_PLAN_ALREADY_EXISTS":
      return translateKey(PLAN.errors.productionPlanAlreadyExists);
    case "PLAN_DESIGN_PLAN_NOT_BELONG_TO_PROJECT":
      return translateKey(PLAN.errors.designPlanNotBelongToProject);
    case "PLAN_DESIGN_PLAN_INVALID":
      return translateKey(PLAN.errors.designPlanInvalid);
    case "PLAN_DESIGN_PLAN_NOT_DONE":
      return translateKey(PLAN.errors.designPlanNotDone);
    case "PLAN_PROJECT_NOT_FOUND":
      return translateKey(PLAN.errors.notFound);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(PLAN.errors.invalidData);
  }

  return undefined;
}

function mapPlanValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(PLAN.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(PLAN.errors.duplicateName);

    default:
      return undefined;
  }
}

export function mapCreatePlanError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPlanBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapPlanValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PLAN.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PLAN.errors.createFailed),
  );
}

export function mapUpdatePlanError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPlanBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapPlanValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(PLAN.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PLAN.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PLAN.errors.updateFailed),
  );
}

export function mapPlanTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPlanBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PLAN.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PLAN.errors.loadListFailed),
  );
}

export function mapPlanDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapPlanBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(PLAN.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PLAN.errors.loadDetailFailed),
  );
}

export function mapPlanExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  return mapApiErrorWithFallback(
    apiError,
    translateKey(PLAN.errors.exportFailed),
  );
}
