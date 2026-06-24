import { useEffect, useState } from "react";
import { useLocale, useTheme } from "@/app/providers";
import { Logo } from "@/components/composite/logo";
import { ThemeToggle } from "@/components/composite/theme-toggle";
import { LanguageToggle } from "@/components/composite/language-toggle";
import { LoginForm } from "@/features/auth/components/login-form";
import styles from "./LoginPage.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { getThemeLogo, isDarkTheme } from "@/utils";

type LoginPageLocationState = {
  authMessage?: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const isDark = isDarkTheme(theme);

  const logoSrc = getThemeLogo(theme);

  useEffect(() => {
    const navigationState = location.state as LoginPageLocationState | null;
    const nextAuthMessage = navigationState?.authMessage;

    if (!nextAuthMessage) {
      return;
    }

    setAuthMessage(nextAuthMessage);
    navigate(
      {
        pathname: location.pathname,
        search: location.search,
        hash: location.hash,
      },
      { replace: true, state: null },
    );
  }, [
    location.hash,
    location.pathname,
    location.search,
    location.state,
    navigate,
  ]);

  return (
    <div className={styles.root}>
      <div className={styles.toggleArea}>
        <LanguageToggle
          locale={locale}
          onToggle={toggleLocale}
          buttonClassName={styles.toggleButton}
        />

        <ThemeToggle
          isDark={isDark}
          onToggle={toggleTheme}
          buttonClassName={styles.toggleButton}
          iconClassName={styles.themeToggleIcon}
        />
      </div>

      <div className={styles.loginArea}>
        <Logo alt="App logo" src={logoSrc} wrapperClassName={styles.logo} />

        <LoginForm authMessage={authMessage} />
      </div>
    </div>
  );
}
