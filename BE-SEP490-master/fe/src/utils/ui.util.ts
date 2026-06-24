import { type Theme, THEME } from "@/data/constants/ui/theme";

export function getThemeLogo(theme: Theme) {
  return isDarkTheme(theme)
    ? "/images/logo/logo-dark.png"
    : "/images/logo/logo-light.png";
}

export function isDarkTheme(theme: Theme) {
  return theme === THEME.dark;
}

export function refreshPage() {
  if (typeof window !== "undefined") {
    window.location.reload();
  }
}
