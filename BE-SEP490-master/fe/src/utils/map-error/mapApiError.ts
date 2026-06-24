import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";

const AUTH = LOCALE_KEYS.messages.auth;
const SYSTEM = LOCALE_KEYS.messages.system;

function isGenericAxiosStatusMessage(message: string | undefined): boolean {
  if (!message?.trim()) {
    return true;
  }

  return /^Request failed with status code \d+$/.test(message.trim());
}

export function mapApiError(err: ApiError): string | undefined {
  if (!err.status) {
    return translateKey(SYSTEM.networkError);
  }

  switch (err.status) {
    case HTTP_STATUS.BAD_REQUEST:
    case HTTP_STATUS.CONFLICT: {
      const detail = err.message?.trim();
      if (detail && !isGenericAxiosStatusMessage(detail)) {
        return detail;
      }
      return undefined;
    }

    case HTTP_STATUS.UNAUTHORIZED: {
      const detail = err.message?.trim();
      if (detail && !isGenericAxiosStatusMessage(detail)) {
        return detail;
      }
      return translateKey(AUTH.sessionExpired);
    }

    case HTTP_STATUS.FORBIDDEN:
      return translateKey(SYSTEM.noActionPermission);

    case HTTP_STATUS.INTERNAL_SERVER_ERROR:
    case HTTP_STATUS.SERVICE_UNAVAILABLE: {
      const detail = err.message?.trim();
      if (detail && !isGenericAxiosStatusMessage(detail)) {
        return detail;
      }

      return translateKey(SYSTEM.serverTryLater);
    }

    default:
      return undefined;
  }
}

export function mapApiErrorWithFallback(
  err: ApiError,
  fallbackMessage: string,
): string {
  return mapApiError(err) ?? fallbackMessage;
}
