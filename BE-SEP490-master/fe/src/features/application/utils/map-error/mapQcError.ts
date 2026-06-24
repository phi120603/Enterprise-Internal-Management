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

const QC = LOCALE_KEYS.application.qc;

function mapQcBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_QC_NOT_FOUND":
      return translateKey(QC.errors.notFound);
    case "APP_QC_NO_APPLICATION":
      return translateKey(QC.errors.noApplication);
    case "APP_QC_UPDATE_NOT_REJECTED":
      return translateKey(QC.errors.updateNotRejected);
    case "APP_QC_ALREADY_EXISTS":
      return translateKey(QC.errors.alreadyExists);
    case "APP_QC_WAREHOUSE_NOT_FOUND":
      return translateKey(QC.errors.warehouseNotFound);
    case "APP_QC_ITEM_WRONG_WAREHOUSE":
      return translateKey(QC.errors.itemWrongWarehouse);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(LOCALE_KEYS.common.unexpectedError);
  }
  return undefined;
}

export function mapQcTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapQcBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(QC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.loadListFailed),
  );
}

export function mapQcDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapQcBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(QC.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.loadDetailFailed),
  );
}

export function mapCreateQcError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapQcBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.createFailed),
  );
}

export function mapUpdateQcError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapQcBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(QC.errors.updateFailed),
  );
}
