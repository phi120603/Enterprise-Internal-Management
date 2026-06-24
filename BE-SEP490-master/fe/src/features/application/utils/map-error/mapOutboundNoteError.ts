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

const OBN = LOCALE_KEYS.application.outboundNote;

function mapEntityMapperError(err: unknown): string | undefined {
  if (isMappingContractError(err)) {
    return translateKey(LOCALE_KEYS.common.unexpectedError);
  }
  return undefined;
}

function mapOutboundNoteBackendCode(code?: string): string | undefined {
  const sharedCode = mapSharedApplicationBackendCode(code);
  if (sharedCode) return sharedCode;

  switch (code) {
    case "APP_OUTBOUND_NOTE_NOT_FOUND":
      return translateKey(OBN.errors.notFound);

    case "APP_OUTBOUND_NOTE_INVALID_ITEM_CATEGORY":
      return translateKey(OBN.errors.invalidItemCategory);
    case "APP_OUTBOUND_NOTE_NO_APPLICATION":
      return translateKey(OBN.errors.noApplication);
    case "APP_OUTBOUND_NOTE_UPDATE_NOT_REJECTED":
      return translateKey(OBN.errors.updateNotRejected);
    case "APP_OUTBOUND_NOTE_MATERIAL_NO_QC":
      return translateKey(OBN.errors.materialNoQc);
    case "APP_OUTBOUND_NOTE_MATERIAL_NO_HARD_GRN":
      return translateKey(OBN.errors.materialNoHardGrn);
    case "APP_OUTBOUND_NOTE_HARD_GRN_NOT_FOUND":
      return translateKey(OBN.errors.hardGrnNotFound);
    case "APP_OUTBOUND_NOTE_TEST_NO_HARD_GRN":
      return translateKey(OBN.errors.testNoHardGrn);
    case "APP_OUTBOUND_NOTE_TEST_NO_QC":
      return translateKey(OBN.errors.testNoQc);
    case "APP_OUTBOUND_NOTE_QC_NOT_FOUND":
      return translateKey(OBN.errors.qcNotFound);
    case "APP_OUTBOUND_NOTE_INVALID_PARAMS":
      return translateKey(OBN.errors.invalidParams);
    case "APP_OUTBOUND_NOTE_ITEM_NOT_FOUND":
      return translateKey(OBN.errors.itemNotFound);
    case "APP_OUTBOUND_NOTE_ITEM_NO_WAREHOUSE":
      return translateKey(OBN.errors.itemNoWarehouse);
    case "APP_OUTBOUND_NOTE_SAMPLE_ITEM_NOT_FOUND":
      return translateKey(OBN.errors.sampleItemNotFound);
    case "APP_OUTBOUND_NOTE_QC_NOT_APPROVED":
      return translateKey(OBN.errors.qcNotApproved);
    case "APP_OUTBOUND_NOTE_QC_WRONG_CATEGORY":
      return translateKey(OBN.errors.qcWrongCategory);
    case "APP_OUTBOUND_NOTE_EXCEED_SAMPLE_QTY":
      return translateKey(OBN.errors.exceedSampleQty);
    case "APP_OUTBOUND_NOTE_EXCEED_STOCK_QTY":
      return translateKey(OBN.errors.exceedStockQty);

    default:
      return undefined;
  }
}

export function mapOutboundNoteTableError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapOutboundNoteBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(OBN.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(OBN.errors.loadListFailed),
  );
}

export function mapOutboundNoteDetailError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapOutboundNoteBackendCode(apiError.code);
  if (backendCode) return backendCode;

  if (apiError.status === HTTP_STATUS.NOT_FOUND) {
    return translateKey(OBN.errors.notFound);
  }

  return mapApiErrorWithFallback(
    apiError,
    translateKey(OBN.errors.loadDetailFailed),
  );
}

export function mapCreateOutboundNoteError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapOutboundNoteBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(OBN.errors.createFailed),
  );
}

export function mapUpdateOutboundNoteError(err: unknown): string {
  const mapperError = mapEntityMapperError(err);
  if (mapperError) return mapperError;

  const apiError: ApiError = toApiError(err);

  const backendCode = mapOutboundNoteBackendCode(apiError.code);
  if (backendCode) return backendCode;

  return mapApiErrorWithFallback(
    apiError,
    translateKey(OBN.errors.updateFailed),
  );
}
