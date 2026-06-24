import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.messages.system;

export function mapExportError(error: unknown | null): string | undefined {
  if (!error) return undefined;

  if (error instanceof Error) {
    if (error.message === "NO_DRAFTS") {
      return translateKey(CK.noExportData);
    }

    return translateKey(SYSTEM.exportFailed);
  }

  return translateKey(SYSTEM.exportUnexpected);
}
