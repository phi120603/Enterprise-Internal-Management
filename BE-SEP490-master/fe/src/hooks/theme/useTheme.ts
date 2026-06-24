import { useEffect } from "react";
import { useLocalStorage } from "@/hooks/storage";
import { THEME, type Theme, DEFAULT_THEME } from "@/data/constants/ui/theme";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";

export function useThemeState() {
  const [theme, setTheme] = useLocalStorage<Theme>(
    LOCAL_STORAGE_KEYS.THEME_STORAGE_KEY,
    DEFAULT_THEME,
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    const themeColor = theme === THEME.dark ? "#111827" : "#ffffff";
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", themeColor);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === THEME.light ? THEME.dark : THEME.light));
  };

  return {
    theme,
    setTheme,
    toggleTheme,
  };
}
