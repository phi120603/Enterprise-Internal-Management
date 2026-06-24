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

const QC = LOCALE_KEYS.application.hardGrn;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(LOCALE_KEYS.common.unexpectedError);
  }
  return undefined;
}

function mapHardGrnBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_HARD_GRN_NOT_FOUND":
      return translateKey(QC.errors.notFound);
    case "APP_HARD_GRN_NO_APPLICATION":
      return translateKey(QC.errors.noApplication);
    case "APP_HARD_GRN_UPDATE_NOT_REJECTED":
      return translateKey(QC.errors.updateNotRejected);
    case "APP_HARD_GRN_NOT_FOR_TEST":
      return translateKey(QC.errors.notForTest);
    case "APP_HARD_GRN_NO_QC":
      return translateKey(QC.errors.noQc);
    case "APP_HARD_GRN_ALREADY_EXISTS":
      return translateKey(QC.errors.alreadyExists);
    case "APP_HARD_GRN_NOT_APPROVED":
      return translateKey(QC.errors.notApproved);
    case "APP_HARD_GRN_ITEM_WRONG_WAREHOUSE":
      return translateKey(QC.errors.itemWrongWarehouse);
    default:
      return undefined;
  }
}

export function mapHardGrnTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapHardGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(QC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.loadListFailed),
  );
}

export function mapHardGrnDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapHardGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(QC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.loadDetailFailed),
  );
}

export function mapCreateHardGrnError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapHardGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.createFailed),
  );
}

export function mapUpdateHardGrnError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapHardGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.updateFailed),
  );
}
