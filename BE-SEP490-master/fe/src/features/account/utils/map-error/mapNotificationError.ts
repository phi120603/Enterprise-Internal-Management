import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import { toApiError, mapApiErrorWithFallback } from "@/utils";

const NOTIFICATION = LOCALE_KEYS.account.notification;

function mapNotificationBackendCode(code?: string): string | undefined {
  switch (code) {
    case "HOD_NOTIFICATION_NOT_FOUND":
      return translateKey(NOTIFICATION.errors.notFound);

    case "HOD_NOTIFICATION_RECIPIENT_REQUIRED":
      return translateKey(NOTIFICATION.errors.recipientRequired);

    case "HOD_USER_NOT_FOUND":
      return translateKey(NOTIFICATION.errors.userNotFound);

    case "HOD_USER_INACTIVE":
      return translateKey(NOTIFICATION.errors.userInactive);

    case "HOD_USER_NOT_LOGGED_IN":
      return translateKey(NOTIFICATION.errors.notLoggedIn);

    default:
      return undefined;
  }
}

export function mapCreateNotificationError(err: unknown): string {
  const apiError: ApiError = toApiError(err);

  const backendCode = mapNotificationBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    return translateKey(NOTIFICATION.errors.recipientRequired);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(NOTIFICATION.errors.userNotFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(NOTIFICATION.errors.createFailed),
  );
}

export function mapMarkReadNotificationError(err: unknown): string {
  const apiError: ApiError = toApiError(err);

  const backendCode = mapNotificationBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(NOTIFICATION.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(NOTIFICATION.errors.markReadFailed),
  );
}
