import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const USER = LOCALE_KEYS.system.user;
const AUTH = LOCALE_KEYS.auth;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(USER.errors.invalidData);
  }

  return undefined;
}

function mapUserValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_EMAIL":
      return translateKey(USER.errors.invalidEmail);

    case "DUPLICATE_EMAIL":
      return translateKey(USER.errors.duplicateEmail);

    case "INVALID_NAME":
      return translateKey(USER.errors.invalidName);

    case "INVALID_ADDRESS":
      return translateKey(USER.errors.invalidAddress);

    case "INVALID_PHONE":
      return translateKey(USER.errors.invalidPhone);

    case "INVALID_DEPARTMENT_ROLES":
      return translateKey(USER.errors.invalidDepartmentRoles);

    default:
      return undefined;
  }
}

function mapUserBackendCode(code?: string): string | undefined {
  switch (code) {
    case "BOD_USER_NOT_FOUND":
      return translateKey(USER.errors.notFound);

    case "BOD_USER_EMAIL_DUPLICATE":
      return translateKey(USER.errors.duplicateEmail);

    case "BOD_USER_NOT_LOGGED_IN":
      return translateKey(USER.errors.notLoggedIn);

    case "BOD_USER_NOT_MANAGER":
      return translateKey(USER.errors.notManager);

    case "BOD_USER_WRONG_DEPARTMENT":
      return translateKey(USER.errors.wrongDepartment);

    case "BOD_USER_NO_DEPARTMENT_MAPPING":
      return translateKey(USER.errors.noDepartmentMapping);

    case "BOD_USER_INVALID_ROLE":
      return translateKey(USER.errors.invalidRole);

    case "BOD_ROLE_NOT_FOUND":
      return translateKey(USER.errors.roleNotFound);

    case "AUTH_USER_EMAIL_ALREADY_EXISTS":
      return translateKey(AUTH.errors.emailAlreadyExists);

    case "AUTH_DEPARTMENT_NOT_ACTIVE":
      return translateKey(AUTH.errors.departmentNotActive);

    default:
      return undefined;
  }
}

export function mapCreateUserError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapUserBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapUserValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(USER.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(USER.errors.createFailed),
  );
}

export function mapUpdateUserError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapUserBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapUserValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(USER.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(USER.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(USER.errors.updateFailed),
  );
}

export function mapUpdateUserStatusWarningCode(
  code?: string | null,
): string | undefined {
  switch (code) {
    case "STATUS_UPDATE_PERMISSION_DENIED":
      return translateKey(USER.errors.statusUpdatePermissionDenied);

    case "STATUS_UPDATE_SELF_FORBIDDEN":
      return translateKey(USER.errors.statusUpdateSelfForbidden);

    case "STATUS_UPDATE_MISSING_TARGET":
      return translateKey(USER.errors.statusUpdateMissingTarget);

    default:
      return undefined;
  }
}

export function mapUserTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(USER.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(USER.errors.loadListFailed),
  );
}

export function mapUserDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(USER.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(USER.errors.loadDetailFailed),
  );
}

export function mapUserExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(USER.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(USER.errors.exportFailed),
  );
}
