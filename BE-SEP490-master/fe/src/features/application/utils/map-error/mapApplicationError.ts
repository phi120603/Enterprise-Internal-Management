import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";
import { mapSharedApplicationBackendCode } from "./mapSharedApplicationError";

const APPLICATION = LOCALE_KEYS.application;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(LOCALE_KEYS.common.unexpectedError);
  }

  return undefined;
}

function mapApplicationBackendCode(code?: string): string | undefined {
  return mapSharedApplicationBackendCode(code);
}

export function mapApplicationListError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapApplicationBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(APPLICATION.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(APPLICATION.errors.loadListFailed),
  );
}

export function mapApplicationError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapApplicationBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(APPLICATION.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(APPLICATION.errors.loadDetailFailed),
  );
}

export function mapApplicationExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(APPLICATION.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(APPLICATION.errors.exportFailed),
  );
}
