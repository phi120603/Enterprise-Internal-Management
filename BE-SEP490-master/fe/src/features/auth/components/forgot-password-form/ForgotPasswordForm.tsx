import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "@/components/typography/text";
import {
  FormGroup,
  FORM_GROUP_DIRECTION,
  FORM_GROUP_GAP,
} from "@/components/composite/form/form-group";
import {
  Message,
  MESSAGE_VARIANTS,
} from "@/components/composite/feedback/message";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
  BUTTON_HEIGHTS,
  BUTTON_PADDINGS,
} from "@/components/composite/button";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { INPUT_HEIGHTS, INPUT_VARIANTS } from "@/components/composite/input";
import { useForgotPasswordForm } from "@/features/auth/hooks/forgot-password";
import { ROUTES } from "@/data/config/routing/routes";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import styles from "./ForgotPasswordForm.module.css";

const AUTH = LOCALE_KEYS.auth;

export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const { email, formError, loading, handleSubmit } = useForgotPasswordForm();

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const success = await handleSubmit();
    if (success) {
      navigate(ROUTES.resetPassword.path, {
        state: { email: email.value.trim() },
      });
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.forgotPasswordForm} noValidate>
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
      </FormGroup>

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
          {translateKey(AUTH.sendRequest)}
        </Text>
      </Button>
    </form>
  );
}
