import { storage } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { resolveLocale, DEFAULT_LOCALE, type Locale } from "@/lib/i18n";
import { useSectionSettings } from "./useSectionSettings";

type AppSettings = {
  locale: Locale;
  // add more app-wide settings here
};

function readAppSettings(): AppSettings {
  const stored = storage.get<string>(LOCAL_STORAGE_KEYS.LOCALE);

  return {
    locale: (resolveLocale(stored) ?? DEFAULT_LOCALE) as Locale,
    // read more settings here
  };
}

function saveAppSettings(values: AppSettings): void {
  storage.set(LOCAL_STORAGE_KEYS.LOCALE, values.locale);
  // save more settings here
}

export function useAppSetting() {
  return useSectionSettings<AppSettings>(readAppSettings(), saveAppSettings);
}
