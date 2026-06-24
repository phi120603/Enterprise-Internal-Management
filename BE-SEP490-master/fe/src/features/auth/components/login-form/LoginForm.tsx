import { ROUTES } from "@/data/config/routing/routes";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "@/components/typography/text";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import {
  Message,
  MESSAGE_VARIANTS,
} from "@/components/composite/feedback/message";
import {
  FormGroup,
  FORM_GROUP_DIRECTION,
  FORM_GROUP_GAP,
} from "@/components/composite/form/form-group";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { PasswordInput } from "@/components/composite/form/password-input/PasswordInput";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
  BUTTON_HEIGHTS,
  BUTTON_PADDINGS,
} from "@/components/composite/button/Button";
import { INPUT_HEIGHTS, INPUT_VARIANTS } from "@/components/composite/input";
import { Link, LINK_TEXT_SIZES } from "@/components/ui/navigation";
import { useLoginForm } from "@/features/auth/hooks/login";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import styles from "./LoginForm.module.css";

type LoginFormProps = {
  authMessage: string | null;
};

const AUTH = LOCALE_KEYS.auth;

export function LoginForm({ authMessage }: LoginFormProps) {
  const navigate = useNavigate();
  const { email, password, formError, loading, handleSubmit } = useLoginForm();

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const success = await handleSubmit();
    if (success) {
      navigate(ROUTES.home.path, { replace: true });
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.loginForm} noValidate>
      {authMessage && (
        <Alert variant={ALERT_VARIANTS.warning}>
          <Text textSize={TEXT_SIZES.md}>{authMessage}</Text>
        </Alert>
      )}

      <FormGroup
        direction={FORM_GROUP_DIRECTION.Vertical}
        gap={FORM_GROUP_GAP.xxl}
        fullWidth
      >
        <FormField
          id="email"
          label={translateKey(AUTH.emailLabel)}
          placeholder={translateKey(AUTH.emailPlaceholder)}
          type="email"
          value={email.value}
          onChange={(e) => email.setValue(e.target.value)}
          onBlur={email.onBlur}
          error={email.error}
          fullWidth
          textSize={TEXT_SIZES.md}
          inputHeight={INPUT_HEIGHTS.xl}
          inputVariant={INPUT_VARIANTS.secondary}
          required
        />

        <FormField
          id="password"
          label={translateKey(AUTH.passwordLabel)}
          placeholder={translateKey(AUTH.passwordPlaceholder)}
          type="password"
          value={password.value}
          onChange={(e) => password.setValue(e.target.value)}
          onBlur={password.onBlur}
          error={password.error}
          message={translateKey(AUTH.passwordMinLength)}
          fullWidth
          textSize={TEXT_SIZES.md}
          inputHeight={INPUT_HEIGHTS.xl}
          inputVariant={INPUT_VARIANTS.secondary}
          required
          inputComponent={PasswordInput}
        />
      </FormGroup>

      {formError && (
        <Message variant={MESSAGE_VARIANTS.error}>
          <Text textSize={TEXT_SIZES.md}>{formError}</Text>
        </Message>
      )}

      <div className={styles.forgotPasswordLink}>
        <Link
          to={ROUTES.forgotPassword.path}
          textSize={LINK_TEXT_SIZES.md}
          weight={TEXT_WEIGHTS.mediumSemibold}
        >
          {translateKey(AUTH.forgotPassword)}
        </Link>
      </div>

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
          {translateKey(AUTH.loginButton)}
        </Text>
      </Button>
    </form>
  );
}
