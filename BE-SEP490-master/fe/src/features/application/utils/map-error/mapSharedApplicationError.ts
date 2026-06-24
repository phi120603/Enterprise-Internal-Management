import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const APPLICATION = LOCALE_KEYS.application;

export function mapSharedApplicationBackendCode(
  code?: string,
): string | undefined {
  switch (code) {
    case "APP_APPLICATION_NOT_FOUND":
      return translateKey(APPLICATION.errors.notFound);

    case "APP_APPLICATION_DUPLICATE_TITLE_TYPE":
      return translateKey(APPLICATION.errors.duplicateTitleType);

    case "APP_APPLICATION_USER_NOT_LOGGED_IN":
      return translateKey(APPLICATION.errors.userNotLoggedIn);

    case "APP_APPLICATION_RESUBMIT_NOT_REJECTED":
      return translateKey(APPLICATION.errors.resubmitNotRejected);

    case "APP_APPLICATION_NO_PENDING_STEP":
      return translateKey(APPLICATION.errors.noPendingStep);

    case "APP_APPLICATION_LOG_INVALID_STEP":
      return translateKey(APPLICATION.errors.logInvalidStep);

    default:
      return undefined;
  }
}
