import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import { toApiError } from "@/utils";

const AUTH = LOCALE_KEYS.auth;

function mapChangePasswordBackendCode(code?: string): string | undefined {
  switch (code) {
    case "AUTH_USER_WRONG_PASSWORD":
      return translateKey(AUTH.errors.wrongPassword);

    case "AUTH_USER_NOT_FOUND":
      return translateKey(AUTH.errors.userNotFound);

    default:
      return undefined;
  }
}

export function mapChangePasswordError(err: unknown): string {
  const apiError: ApiError = toApiError(err);

  const backendCode = mapChangePasswordBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return translateKey(AUTH.errors.changePasswordFailed);
}
