import { useLocale, useTheme } from "@/app/providers";
import { MESSAGES } from "@/data/constants/messages";
import { TEXT_SIZES } from "@/components/typography/text";
import { Logo } from "@/components/composite/logo";
import { ThemeToggle } from "@/components/composite/theme-toggle";
import { LanguageToggle } from "@/components/composite/language-toggle";
import { NavigateBack } from "@/components/composite/navigate-back";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";
import styles from "./ForgotPasswordPage.module.css";
import { getThemeLogo, isDarkTheme } from "@/utils";

export function ForgotPasswordPage() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const isDark = isDarkTheme(theme);

  const logoSrc = getThemeLogo(theme);

  return (
    <div className={styles.root}>
      <div className={styles.backArea}>
        <NavigateBack
          backHref="/login"
          backText={MESSAGES.navigation.backToLogin}
          className={styles.navigateBackLink}
          textSize={TEXT_SIZES.xl}
        />

        <div className={styles.toggleArea}>
          <LanguageToggle
            locale={locale}
            onToggle={toggleLocale}
            buttonClassName={styles.toggleButton}
          />

          <ThemeToggle
            isDark={isDark}
            onToggle={toggleTheme}
            buttonClassName={styles.themeToggleButton}
            iconClassName={styles.themeToggleIcon}
          />
        </div>
      </div>

      <div className={styles.forgotPasswordArea}>
        <Logo alt="App logo" src={logoSrc} wrapperClassName={styles.logo} />

        <ForgotPasswordForm />
      </div>
    </div>
  );
}
