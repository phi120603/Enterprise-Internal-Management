import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import { mapApiErrorWithFallback, toApiError } from "@/utils";

const AUTH = LOCALE_KEYS.auth;

export function mapLoginError(err: any): string {
  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.UNAUTHORIZED) {
    switch (apiError.code) {
      case "INVALID_CREDENTIALS":
        return translateKey(AUTH.errors.invalidCredentials);

      case "ACCOUNT_DISABLED":
        return translateKey(AUTH.errors.accountDisabled);
    }
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(AUTH.errors.loginFailed),
  );
}
