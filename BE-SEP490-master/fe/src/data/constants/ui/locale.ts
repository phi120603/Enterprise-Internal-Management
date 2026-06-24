export const LOCALE = {
  vi: "vi",
  en: "en",
} as const;

export type Locale = (typeof LOCALE)[keyof typeof LOCALE];

export const DEFAULT_LOCALE: Locale = LOCALE.vi;
