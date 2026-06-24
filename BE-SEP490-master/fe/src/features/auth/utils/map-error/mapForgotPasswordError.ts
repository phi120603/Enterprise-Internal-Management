import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import { mapApiErrorWithFallback } from "@/utils";

const AUTH = LOCALE_KEYS.auth;

export function mapForgotPasswordError(err: ApiError): string {
  if (err.status === HTTP_STATUS.BAD_REQUEST) {
    switch (err.code) {
      case "INVALID_EMAIL":
        return translateKey(AUTH.errors.invalidEmail);

      default:
        return translateKey(AUTH.errors.invalidRequest);
    }
  }

  if (err.status === HTTP_STATUS.TOO_MANY_REQUESTS) {
    return translateKey(AUTH.errors.tooManyResetAttempts);
  }

  return mapApiErrorWithFallback(
    err,
    translateKey(AUTH.errors.resetEmailFailed),
  );
}
