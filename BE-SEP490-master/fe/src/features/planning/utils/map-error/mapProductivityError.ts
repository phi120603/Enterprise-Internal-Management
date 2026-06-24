import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApiError } from "@/types";
import { toApiError } from "@/utils";

const SK = LOCALE_KEYS.setting;

function mapProductivityBackendCode(code?: string): string | undefined {
  switch (code) {
    case "PLAN_PRODUCTIVITY_NOT_FOUND":
      return translateKey(SK.productivityNotFound);
    case "PLAN_PRODUCTIVITY_MUST_BE_POSITIVE":
      return translateKey(SK.productivityMustBePositive);
    case "PLAN_PRODUCTIVITY_WORKING_HOURS_ZERO":
      return translateKey(SK.productivityWorkingHoursZero);
    case "PLAN_PRODUCTIVITY_WORKING_HOURS_EXCEEDS_24H":
      return translateKey(SK.productivityWorkingHoursExceeds24H);
    default:
      return undefined;
  }
}

export function mapUpdateProductivityError(err: unknown): string {
  const apiError: ApiError = toApiError(err);
  return (
    mapProductivityBackendCode(apiError.code) ??
    translateKey(SK.productivityUpdateFailed)
  );
}
