import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const DEPARTMENT = LOCALE_KEYS.system.department;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(DEPARTMENT.errors.invalidData);
  }

  return undefined;
}

function mapDepartmentValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(DEPARTMENT.errors.invalidName);

    case "INVALID_STATUS":
      return translateKey(DEPARTMENT.errors.invalidStatus);

    default:
      return undefined;
  }
}

function mapDepartmentBackendCode(code?: string): string | undefined {
  switch (code) {
    case "BOD_DEPARTMENT_NOT_FOUND":
      return translateKey(DEPARTMENT.errors.notFound);

    case "BOD_DEPARTMENT_CODE_DUPLICATE":
      return translateKey(DEPARTMENT.errors.codeDuplicate);

    case "BOD_DEPARTMENT_NOT_ACTIVE":
      return translateKey(DEPARTMENT.errors.notActive);

    default:
      return undefined;
  }
}

export function mapUpdateDepartmentError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDepartmentBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapDepartmentValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(DEPARTMENT.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DEPARTMENT.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DEPARTMENT.errors.updateFailed),
  );
}

export function mapUpdateDepartmentStatusWarningCode(
  code?: string | null,
): string | undefined {
  switch (code) {
    case "STATUS_UPDATE_PERMISSION_DENIED":
      return translateKey(DEPARTMENT.errors.statusUpdatePermissionDenied);

    case "STATUS_UPDATE_NON_EMPTY_FORBIDDEN":
      return translateKey(DEPARTMENT.errors.statusUpdateNonEmptyForbidden);

    case "STATUS_UPDATE_MISSING_TARGET":
      return translateKey(DEPARTMENT.errors.statusUpdateMissingTarget);

    default:
      return undefined;
  }
}

export function mapCreateDepartmentError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapDepartmentBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapDepartmentValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(DEPARTMENT.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DEPARTMENT.errors.createFailed),
  );
}

export function mapDepartmentTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DEPARTMENT.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DEPARTMENT.errors.loadListFailed),
  );
}

export function mapDepartmentDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(DEPARTMENT.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DEPARTMENT.errors.loadDetailFailed),
  );
}

export function mapDepartmentExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(DEPARTMENT.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(DEPARTMENT.errors.exportFailed),
  );
}
