import { HTTP_STATUS } from "@/data/constants/http-status";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import {
  isMappingContractError,
  toApiError,
  mapApiErrorWithFallback,
} from "@/utils";

const SKETCH = LOCALE_KEYS.rd.sketch;

/** Maps backend RD_SKETCH_* error codes returned by the server. */
function mapSketchBackendCode(code?: string): string | undefined {
  switch (code) {
    case "RD_SKETCH_NOT_FOUND":
      return translateKey(SKETCH.errors.notFound);
    case "RD_SKETCH_DRAFT_NOT_FOUND":
      return translateKey(SKETCH.errors.invalidDraft);
    case "RD_SKETCH_DRAFT_NOT_APPROVED":
      return translateKey(SKETCH.errors.draftNotApproved);
    case "RD_SKETCH_NO_MATERIALS":
      return translateKey(SKETCH.errors.fabricCategoriesRequired);
    case "RD_SKETCH_DUPLICATE_MATERIAL":
      return translateKey(SKETCH.errors.duplicateMaterial);
    case "RD_SKETCH_MATERIAL_INVALID_QUANTITY":
      return translateKey(SKETCH.errors.materialInvalidQuantity);
    case "RD_SKETCH_EDIT_NOT_ALLOWED":
      return translateKey(SKETCH.errors.cannotEdit);
    default:
      return undefined;
  }
}

function mapSketchValidationError(code?: string): string | undefined {
  switch (code) {
    case "INVALID_NAME":
      return translateKey(SKETCH.errors.invalidName);

    case "DUPLICATE_NAME":
      return translateKey(SKETCH.errors.duplicateName);

    case "INVALID_COLLECTION":
      return translateKey(SKETCH.errors.invalidCollection);

    case "INVALID_CATEGORY":
      return translateKey(SKETCH.errors.invalidCategory);

    case "INVALID_DRAFT":
      return translateKey(SKETCH.errors.invalidDraft);

    default:
      return undefined;
  }
}

function mapSketchMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(SKETCH.errors.invalidData);
  }

  return undefined;
}

export function mapCreateSketchError(err: unknown): string {
  const mapperError = mapSketchMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSketchBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapSketchValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(SKETCH.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(SKETCH.errors.duplicateName);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(SKETCH.errors.createFailed),
  );
}

export function mapUpdateSketchError(err: unknown): string {
  const mapperError = mapSketchMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSketchBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.BAD_REQUEST) {
    const validation = mapSketchValidationError(apiError.code);
    if (validation) return validation;

    return translateKey(SKETCH.errors.invalidData);
  }

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(SKETCH.errors.notFound);
  }

  if (apiError.status === HTTP_STATUS.CONFLICT) {
    return translateKey(SKETCH.errors.modifiedByOther);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(SKETCH.errors.updateFailed),
  );
}

export function mapSketchTableError(err: unknown): string {
  const mapperError = mapSketchMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSketchBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(SKETCH.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(SKETCH.errors.loadListFailed),
  );
}

export function mapSketchDetailError(err: unknown): string {
  const mapperError = mapSketchMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapSketchBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(SKETCH.errors.notFoundDetail);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(SKETCH.errors.loadDetailFailed),
  );
}

export function mapSketchExportError(err: unknown): string {
  const mapperError = mapSketchMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  if (apiError.code === "EXPORT_LIMIT_EXCEEDED") {
    return translateKey(SKETCH.errors.exportLimitExceeded);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(SKETCH.errors.exportFailed),
  );
}
