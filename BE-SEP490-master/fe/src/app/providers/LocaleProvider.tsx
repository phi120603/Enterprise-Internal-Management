import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "@/hooks/storage";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { assertDefined, isDefined } from "@/utils/object.util";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  getNextLocale,
  type Locale,
  type TranslationParams,
  resolveLocale,
  setCurrentLocale,
  translateKeyWithParams,
} from "@/lib/i18n/locale";
import { refreshPage } from "@/utils/ui.util";

type TranslateFn = (
  key: string,
  params?: TranslationParams,
  options?: {
    defaultValue?: string;
  },
) => string;

type LocaleContextType = {
  locale: Locale;
  supportedLocales: readonly Locale[];
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: TranslateFn;
};

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

type LocaleProviderProps = {
  children: ReactNode;
};

function getInitialLocale(): Locale {
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [storedLocale, setStoredLocale] = useLocalStorage<string>(
    LOCAL_STORAGE_KEYS.LOCALE,
    getInitialLocale(),
  );

  const locale = resolveLocale(storedLocale) ?? DEFAULT_LOCALE;

  useEffect(() => {
    setCurrentLocale(locale);

    if (storedLocale !== locale) {
      setStoredLocale(locale);
    }

    const documentElement = globalThis.document?.documentElement;
    if (isDefined(documentElement)) {
      documentElement.lang = locale;
    }
  }, [locale, setStoredLocale, storedLocale]);

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      const resolved = resolveLocale(nextLocale) ?? DEFAULT_LOCALE;
      setStoredLocale(resolved);
    },
    [setStoredLocale],
  );

  const toggleLocale = useCallback(() => {
    setLocale(getNextLocale(locale));
    refreshPage();
  }, [locale, setLocale]);

  const translate = useCallback<TranslateFn>(
    (key, params, options) => {
      return translateKeyWithParams(key, params, {
        locale,
        defaultValue: options?.defaultValue,
      });
    },
    [locale],
  );

  const value = useMemo<LocaleContextType>(
    () => ({
      locale,
      supportedLocales: SUPPORTED_LOCALES,
      setLocale,
      toggleLocale,
      t: translate,
    }),
    [locale, setLocale, toggleLocale, translate],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);

  return assertDefined(context, "useLocale must be used inside LocaleProvider");
}
