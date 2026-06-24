import { resources } from "@/locales";
import {
  DEFAULT_LOCALE,
  LOCALE,
  type Locale,
} from "@/data/constants/ui/locale";
export { DEFAULT_LOCALE };
export { type Locale };

export const LOCALE_VALUES = LOCALE;

export const SUPPORTED_LOCALES = [LOCALE_VALUES.vi, LOCALE_VALUES.en] as const;

export type TranslationParams = Record<
  string,
  string | number | boolean | null | undefined
>;

type TranslationObject = Record<string, unknown>;

const FALLBACK_LOCALE: Locale = DEFAULT_LOCALE;
const warnedFallbacks = new Set<string>();

let currentLocale: Locale = FALLBACK_LOCALE;

function warnMissingTranslation(
  level: "default-locale" | "key",
  key: string,
  locale: Locale,
): void {
  const warningId = `${level}:${locale}:${key}`;
  if (warnedFallbacks.has(warningId)) return;

  warnedFallbacks.add(warningId);

  console.warn("[i18n] Missing translation fallback used", {
    key,
    locale,
    fallbackLocale: FALLBACK_LOCALE,
    level,
  });
}

function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale);
}

export function resolveLocale(localeLike?: string | null): Locale | null {
  if (!localeLike) return null;

  const normalized = localeLike.trim().toLowerCase();
  if (!normalized) return null;

  if (isLocale(normalized)) return normalized;

  const languageCode = normalized.split("-")[0];
  if (isLocale(languageCode)) return languageCode;

  return null;
}

export function getCurrentLocale(): Locale {
  return currentLocale;
}

export function setCurrentLocale(locale: Locale): void {
  currentLocale = locale;
}

function readTranslationNode(locale: Locale, key: string): unknown {
  const segments = key.split(".").filter(Boolean);
  if (segments.length === 0) return null;

  let node: unknown = resources[locale];

  for (const segment of segments) {
    if (typeof node !== "object" || node === null || !(segment in node)) {
      return null;
    }

    node = (node as TranslationObject)[segment];
  }

  return node;
}

function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;

  return template.replace(/{{\s*([\w.-]+)\s*}}/g, (_, key: string) => {
    const value = params[key];
    return value === null || value === undefined ? "" : String(value);
  });
}

function t(
  key: string,
  params?: TranslationParams,
  options?: {
    locale?: Locale;
    defaultValue?: string;
  },
): string {
  const locale = options?.locale ?? currentLocale;
  const fallback = options?.defaultValue ?? key;

  const primary = readTranslationNode(locale, key);
  if (typeof primary === "string") {
    return interpolate(primary, params);
  }

  if (locale !== FALLBACK_LOCALE) {
    const fallbackNode = readTranslationNode(FALLBACK_LOCALE, key);
    if (typeof fallbackNode === "string") {
      warnMissingTranslation("default-locale", key, locale);
      return interpolate(fallbackNode, params);
    }
  }

  const fallbackNode = readTranslationNode(FALLBACK_LOCALE, key);
  if (typeof fallbackNode === "string") {
    return interpolate(fallbackNode, params);
  }

  warnMissingTranslation("key", key, locale);

  return fallback;
}

export function translateKey(key: string): string {
  return t(key, undefined, { defaultValue: key });
}

export function translateKeyWithParams(
  key: string,
  params?: TranslationParams,
  options?: {
    locale?: Locale;
    defaultValue?: string;
  },
): string {
  return t(key, params, {
    locale: options?.locale,
    defaultValue: options?.defaultValue ?? key,
  });
}

export function isSupportedLocale(localeLike?: string | null): boolean {
  return Boolean(resolveLocale(localeLike));
}

export function getNextLocale(locale: Locale): Locale {
  return locale === LOCALE_VALUES.vi ? LOCALE_VALUES.en : LOCALE_VALUES.vi;
}
