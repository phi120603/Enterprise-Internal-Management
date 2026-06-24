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

const GRN = LOCALE_KEYS.application.softGrn;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(GRN.errors.invalidData);
  }

  return undefined;
}

function mapSoftGrnBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_SOFT_GRN_NOT_FOUND":
      return translateKey(GRN.errors.notFound);
    case "APP_SOFT_GRN_NO_APPLICATION":
      return translateKey(GRN.errors.noApplication);
    case "APP_SOFT_GRN_NOT_APPROVED":
      return translateKey(GRN.errors.notApproved);
    case "APP_SOFT_GRN_UPDATE_NOT_REJECTED":
      return translateKey(GRN.errors.updateNotRejected);
    case "APP_SOFT_GRN_TITLE_EMPTY":
      return translateKey(GRN.errors.titleEmpty);
    case "APP_SOFT_GRN_ITEMS_EMPTY":
      return translateKey(GRN.errors.itemsEmpty);
    case "APP_SOFT_GRN_ALREADY_EXISTS":
      return translateKey(GRN.errors.alreadyExists);
    case "APP_SOFT_GRN_RECORD_NO_APPLICATION":
      return translateKey(GRN.errors.recordNoApplication);
    case "APP_SOFT_GRN_RECORD_NOT_APPROVED":
      return translateKey(GRN.errors.recordNotApproved);
    case "APP_SOFT_GRN_REPLACEMENT_ORDER_NOT_FOUND":
      return translateKey(GRN.errors.replacementOrderNotFound);
    case "APP_SOFT_GRN_REPLACEMENT_ORDER_ALREADY_USED":
      return translateKey(GRN.errors.replacementOrderAlreadyUsed);
    case "APP_SOFT_GRN_QC_NO_DATA":
      return translateKey(GRN.errors.qcNoData);
    case "APP_SOFT_GRN_WAREHOUSE_NOT_DETERMINED":
      return translateKey(GRN.errors.warehouseNotDetermined);
    case "APP_SOFT_GRN_NO_FAIL_LINES":
      return translateKey(GRN.errors.noFailLines);
    case "APP_SOFT_GRN_WAREHOUSE_NOT_FOUND":
      return translateKey(GRN.errors.warehouseNotFound);
    case "APP_SOFT_GRN_ITEM_WRONG_WAREHOUSE":
      return translateKey(GRN.errors.itemWrongWarehouse);
    case "APP_SOFT_GRN_ITEM_SKU_CONFLICT":
      return translateKey(GRN.errors.itemSkuConflict);
    case "APP_SOFT_GRN_ITEM_CODE_CONFLICT":
      return translateKey(GRN.errors.itemCodeConflict);
    case "APP_SOFT_GRN_ITEM_NAME_CONFLICT":
      return translateKey(GRN.errors.itemNameConflict);
    case "APP_SOFT_GRN_ITEM_NOT_FOUND":
      return translateKey(GRN.errors.itemNotFound);
    case "APP_SOFT_GRN_ITEM_CODE_UNIQUE_FAILED":
      return translateKey(GRN.errors.itemCodeUniqueFailed);
    case "APP_SOFT_GRN_SKU_UNIQUE_FAILED":
      return translateKey(GRN.errors.skuUniqueFailed);
    default:
      return undefined;
  }
}

function mapSoftGrnValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_TITLE":
      return translateKey(GRN.errors.invalidTitle);

    case "INVALID_RECORD":
      return translateKey(GRN.errors.invalidRecord);

    case "INVALID_ITEMS":
      return translateKey(GRN.errors.invalidItems);

    case "INVALID_ITEM_DATA":
      return translateKey(GRN.errors.invalidItemData);

    default:
      return undefined;
  }
}

export function mapCreateSoftGrnError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSoftGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapSoftGrnValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(GRN.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(GRN.errors.invalidRecord);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(GRN.errors.createFailed),
  );
}

export function mapUpdateSoftGrnError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSoftGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapSoftGrnValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(GRN.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(GRN.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(GRN.errors.updateFailed),
  );
}

export function mapSoftGrnTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSoftGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(GRN.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(GRN.errors.loadListFailed),
  );
}

export function mapSoftGrnDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSoftGrnBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(GRN.errors.notFoundDetail);
  }

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    return translateKey(GRN.errors.invalidId);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(GRN.errors.loadDetailFailed),
  );
}
