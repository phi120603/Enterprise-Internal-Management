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

const APPLICATION = LOCALE_KEYS.application.proposal;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(LOCALE_KEYS.common.unexpectedError);
  }

  return undefined;
}

function mapProposalBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_PROPOSAL_NOT_FOUND":
      return translateKey(APPLICATION.errors.notFound);

    case "APP_PROPOSAL_NO_APPLICATION":
      return translateKey(APPLICATION.errors.noApplication);

    case "APP_PROPOSAL_INVALID_TYPE":
      return translateKey(APPLICATION.errors.invalidType);

    default:
      return undefined;
  }
}

export function mapProposalTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProposalBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(APPLICATION.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(APPLICATION.errors.loadListFailed),
  );
}

export function mapProposalDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapProposalBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(APPLICATION.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(APPLICATION.errors.loadDetailFailed),
  );
}

export function mapProposalExportError(err: unknown): string {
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
