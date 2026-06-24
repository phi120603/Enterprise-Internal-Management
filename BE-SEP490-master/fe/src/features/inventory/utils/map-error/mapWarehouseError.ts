import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const WAREHOUSE = LOCALE_KEYS.inventory.warehouse;

/** Maps backend INV_WAREHOUSE_* error codes returned by the server. */
function mapWarehouseBackendCode(code?: string): string | undefined {
  switch (code) {
    case "INV_WAREHOUSE_NOT_FOUND":
      return translateKey(WAREHOUSE.errors.notFound);
    case "INV_WAREHOUSE_CODE_GENERATE_FAILED":
      return translateKey(WAREHOUSE.errors.codeGenerateFailed);
    default:
      return undefined;
  }
}

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(WAREHOUSE.errors.invalidData);
  }

  return undefined;
}

function mapWarehouseValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(WAREHOUSE.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(WAREHOUSE.errors.duplicateName);

    case "INVALID_DESCRIPTION":
      return translateKey(WAREHOUSE.errors.invalidDescription);

    default:
      return undefined;
  }
}

export function mapCreateWarehouseError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapWarehouseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapWarehouseValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(WAREHOUSE.errors.invalidData);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(WAREHOUSE.errors.createFailed),
  );
}

export function mapUpdateWarehouseError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapWarehouseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapWarehouseValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(WAREHOUSE.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(WAREHOUSE.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(WAREHOUSE.errors.updateFailed),
  );
}

export function mapWarehouseTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapWarehouseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(WAREHOUSE.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(WAREHOUSE.errors.loadListFailed),
  );
}

export function mapWarehouseDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapWarehouseBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(WAREHOUSE.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(WAREHOUSE.errors.loadDetailFailed),
  );
}
