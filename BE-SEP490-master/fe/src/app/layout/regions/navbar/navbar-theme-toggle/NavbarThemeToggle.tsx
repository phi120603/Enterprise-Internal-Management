import { useTheme } from "@/app/providers";
import { ThemeToggle } from "@/components/composite/theme-toggle";
import { isDarkTheme } from "@/utils";

type NavbarThemeToggleProps = {
  buttonClassName?: string;
  iconClassName?: string;
};

export function NavbarThemeToggle({
  buttonClassName,
  iconClassName,
}: NavbarThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = isDarkTheme(theme);

  return (
    <ThemeToggle
      isDark={isDark}
      onToggle={toggleTheme}
      buttonClassName={buttonClassName}
      iconClassName={iconClassName}
    />
  );
}
