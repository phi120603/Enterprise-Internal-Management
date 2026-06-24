import { useState, type SyntheticEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useLocale, useTheme } from "@/app/providers";
import { MESSAGES } from "@/data/constants/messages";
import { ROUTES } from "@/data/config/routing/routes";
import { Logo } from "@/components/composite/logo";
import { ThemeToggle } from "@/components/composite/theme-toggle";
import { LanguageToggle } from "@/components/composite/language-toggle";
import { NavigateBack } from "@/components/composite/navigate-back";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "@/components/typography/text";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { PasswordInput } from "@/components/composite/form/password-input/PasswordInput";
import {
  Message,
  MESSAGE_VARIANTS,
} from "@/components/composite/feedback/message";
import {
  Button,
  BUTTON_HEIGHTS,
  BUTTON_PADDINGS,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { INPUT_HEIGHTS, INPUT_VARIANTS } from "@/components/composite/input";
import { authService } from "@/features/auth/services";
import { LOCALE_KEYS } from "@/locales";
import { Toast, translateKey } from "@/lib";
import { getThemeLogo, isDarkTheme } from "@/utils";
import styles from "./ResetPasswordPage.module.css";

const AUTH = LOCALE_KEYS.auth;

type ResetPasswordLocationState = {
  email?: string;
};

function resolveApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return translateKey(AUTH.errors.resetPasswordFailed);
  }

  const payload = error.response?.data;
  if (typeof payload === "string" && payload.trim()) {
    return payload;
  }

  if (payload && typeof payload === "object") {
    const message = (payload as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) {
      return message;
    }
  }

  return error.message || translateKey(AUTH.errors.resetPasswordFailed);
}

export function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const isDark = isDarkTheme(theme);
  const logoSrc = getThemeLogo(theme);

  const state = location.state as ResetPasswordLocationState | null;
  const [email, setEmail] = useState(state?.email ?? "");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!email.trim() || !otp.trim() || !newPassword || !confirmPassword) {
      setFormError(translateKey(AUTH.errors.invalidRequest));
      return;
    }

    if (newPassword.length < 6) {
      setFormError(translateKey(AUTH.passwordMinLength));
      return;
    }

    if (newPassword !== confirmPassword) {
      setFormError(translateKey(AUTH.errors.passwordConfirmMismatch));
      return;
    }

    try {
      setLoading(true);
      await authService.resetPassword({
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });
      Toast.success(translateKey(AUTH.resetPasswordSuccess));
      navigate(ROUTES.login.path, { replace: true });
    } catch (error) {
      setFormError(resolveApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.backArea}>
        <NavigateBack
          backHref={ROUTES.forgotPassword.path}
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

      <div className={styles.resetArea}>
        <Logo alt="App logo" src={logoSrc} wrapperClassName={styles.logo} />
        <form onSubmit={onSubmit} className={styles.form} noValidate>
          <FormField
            id="reset-email"
            label={translateKey(AUTH.emailLabel)}
            placeholder={translateKey(AUTH.emailPlaceholder)}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            fullWidth
            textSize={TEXT_SIZES.md}
            inputHeight={INPUT_HEIGHTS.xl}
            inputVariant={INPUT_VARIANTS.secondary}
            required
          />
          <FormField
            id="reset-otp"
            label={translateKey(AUTH.otpLabel)}
            placeholder={translateKey(AUTH.otpPlaceholder)}
            value={otp}
            onChange={(event) => setOtp(event.target.value)}
            fullWidth
            textSize={TEXT_SIZES.md}
            inputHeight={INPUT_HEIGHTS.xl}
            inputVariant={INPUT_VARIANTS.secondary}
            required
          />
          <FormField
            id="reset-new-password"
            label={translateKey(AUTH.newPasswordLabel)}
            placeholder={translateKey(AUTH.newPasswordPlaceholder)}
            type="password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            fullWidth
            textSize={TEXT_SIZES.md}
            inputHeight={INPUT_HEIGHTS.xl}
            inputVariant={INPUT_VARIANTS.secondary}
            required
            inputComponent={PasswordInput}
          />
          <FormField
            id="reset-confirm-password"
            label={translateKey(AUTH.confirmPasswordLabel)}
            placeholder={translateKey(AUTH.confirmPasswordPlaceholder)}
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            fullWidth
            textSize={TEXT_SIZES.md}
            inputHeight={INPUT_HEIGHTS.xl}
            inputVariant={INPUT_VARIANTS.secondary}
            required
            inputComponent={PasswordInput}
          />

          {formError && (
            <Message variant={MESSAGE_VARIANTS.error}>
              <Text textSize={TEXT_SIZES.md}>{formError}</Text>
            </Message>
          )}

          <Button
            type="submit"
            variant={BUTTON_VARIANTS.primaryGradient}
            loading={loading}
            radius={BUTTON_RADIUS.full}
            height={BUTTON_HEIGHTS.lg}
            padding={BUTTON_PADDINGS.xl}
            className={styles.submitSection}
          >
            <Text textSize={TEXT_SIZES.md} weight={TEXT_WEIGHTS.mediumSemibold}>
              {translateKey(AUTH.resetPasswordButton)}
            </Text>
          </Button>
        </form>
      </div>
    </div>
  );
}
