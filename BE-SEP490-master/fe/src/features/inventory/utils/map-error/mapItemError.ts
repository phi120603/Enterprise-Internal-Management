import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const ITEM = LOCALE_KEYS.inventory.item;

/** Maps backend INV_ITEM_* error codes returned by the server. */
function mapItemBackendCode(code?: string): string | undefined {
  switch (code) {
    case "INV_ITEM_NOT_FOUND":
      return translateKey(ITEM.errors.notFound);
    case "INV_ITEM_CODE_DUPLICATE":
      return translateKey(ITEM.errors.codeDuplicate);
    case "INV_ITEM_SKU_DUPLICATE":
      return translateKey(ITEM.errors.skuDuplicate);
    case "INV_ITEM_WRONG_WAREHOUSE":
      return translateKey(ITEM.errors.wrongWarehouse);
    case "INV_WAREHOUSE_NOT_FOUND":
      return translateKey(ITEM.errors.notFound);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(ITEM.errors.invalidData);
  }

  return undefined;
}

function mapItemValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_IMAGE":
      return translateKey(ITEM.errors.invalidImage);

    case "INVALID_NAME":
      return translateKey(ITEM.errors.invalidName);

    case "INVALID_CODE":
      return translateKey(ITEM.errors.invalidCode);

    case "INVALID_SKU_CODE":
      return translateKey(ITEM.errors.invalidSkuCode);

    case "DUPLICATE_NAME":
      return translateKey(ITEM.errors.duplicateName);

    case "INVALID_TAGS":
      return translateKey(ITEM.errors.invalidTags);

    case "INVALID_VENDOR":
      return translateKey(ITEM.errors.invalidVendor);

    case "INVALID_QUANTITY":
      return translateKey(ITEM.errors.invalidQuantity);

    case "INVALID_SAMPLE_QUANTITY":
      return translateKey(ITEM.errors.invalidSampleQuantity);

    case "INVALID_WAREHOUSE":
      return translateKey(ITEM.errors.invalidWarehouse);

    case "INVALID_CATEGORY":
      return translateKey(ITEM.errors.invalidCategory);

    default:
      return undefined;
  }
}

export function mapCreateItemError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapItemBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapItemValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(ITEM.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(ITEM.errors.createFailed),
  );
}

export function mapUpdateItemError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapItemBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapItemValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(ITEM.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(ITEM.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(ITEM.errors.updateFailed),
  );
}

export function mapItemTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapItemBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(ITEM.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(ITEM.errors.loadListFailed),
  );
}

export function mapItemDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapItemBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(ITEM.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(ITEM.errors.loadDetailFailed),
  );
}

export function mapItemExportError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    return translateKey(ITEM.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(ITEM.errors.exportFailed),
  );
}
