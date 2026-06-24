import { useState, useEffect, type ChangeEvent } from "react";
import { Heading } from "@/components/typography/heading";
import { DetailGrid } from "@/components/composite/detail";
import { FormField } from "@/components/composite/form/form-field/FormField";
import { PasswordInput } from "@/components/composite/form/password-input/PasswordInput";
import { SubmitActionButton } from "@/components/composite/buttons/submit-action-button";
import {
  Alert,
  ALERT_VARIANTS,
} from "@/components/composite/feedback/alert/Alert";
import { translateKey, Toast } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { validatePassword } from "@/features/auth/utils";
import { useChangePasswordMutation } from "@/features/account/hooks/profile";
import { mapChangePasswordError } from "@/features/account/utils/map-error";
import { validationMessage } from "@/utils";
import styles from "./ChangePasswordCard.module.css";

type ChangePasswordFormState = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const AK = LOCALE_KEYS.auth;
const SK = LOCALE_KEYS.setting;

const changePasswordValidators = {
  oldPassword: validatePassword,
  newPassword: validatePassword,
  confirmPassword: (value: string, form?: ChangePasswordFormState) => {
    if (!value) return validationMessage.required(AK.confirmPasswordLabel);
    if (form && value !== form.newPassword)
      return translateKey(AK.errors.passwordConfirmMismatch);
    return undefined;
  },
};

export function ChangePasswordCard({
  onDirtyChange,
}: {
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [form, setForm] = useState<ChangePasswordFormState>({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ChangePasswordFormState, string>>
  >({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ChangePasswordFormState, boolean>>
  >({});
  const [apiError, setApiError] = useState<string | undefined>();

  const mutation = useChangePasswordMutation();

  const isDirty =
    form.oldPassword !== "" ||
    form.newPassword !== "" ||
    form.confirmPassword !== "";

  useEffect(() => {
    onDirtyChange?.(isDirty);
  }, [isDirty, onDirtyChange]);

  const handleChange =
    (field: keyof ChangePasswordFormState) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setApiError(undefined);
      const next = { ...form, [field]: e.target.value };
      setForm(next);
      if (touched[field]) {
        setErrors(validate(next));
      }
    };

  const handleBlur = (field: keyof ChangePasswordFormState) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(form));
  };

  function validate(values: ChangePasswordFormState) {
    const result: Partial<Record<keyof ChangePasswordFormState, string>> = {};
    const oldErr = changePasswordValidators.oldPassword(values.oldPassword);
    if (oldErr) result.oldPassword = oldErr;
    const newErr = changePasswordValidators.newPassword(values.newPassword);
    if (newErr) result.newPassword = newErr;
    if (
      !newErr &&
      values.oldPassword &&
      values.newPassword &&
      values.oldPassword === values.newPassword
    ) {
      result.newPassword = translateKey(AK.errors.newPasswordMustDifferFromOld);
    }
    const confirmErr = changePasswordValidators.confirmPassword(
      values.confirmPassword,
      values,
    );
    if (confirmErr) result.confirmPassword = confirmErr;
    return result;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    const allTouched: Record<keyof ChangePasswordFormState, boolean> = {
      oldPassword: true,
      newPassword: true,
      confirmPassword: true,
    };
    setTouched(allTouched);

    if (Object.keys(nextErrors).length > 0) return;

    setApiError(undefined);
    try {
      await mutation.mutateAsync({
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });
      Toast.success(translateKey(AK.changePasswordSuccess));
      setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      setErrors({});
      setTouched({});
    } catch (error) {
      setApiError(mapChangePasswordError(error));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <Heading level={3}>{translateKey(SK.passwordSectionTitle)}</Heading>

      {apiError && <Alert variant={ALERT_VARIANTS.error}>{apiError}</Alert>}

      <DetailGrid>
        <FormField
          id="oldPassword"
          label={translateKey(AK.oldPasswordLabel)}
          placeholder={translateKey(AK.oldPasswordPlaceholder)}
          value={form.oldPassword}
          onChange={handleChange("oldPassword")}
          onBlur={handleBlur("oldPassword")}
          error={touched.oldPassword ? errors.oldPassword : undefined}
          inputComponent={PasswordInput}
          fullWidth
          required
        />

        <div className={styles.gridSpacer} aria-hidden="true" />

        <FormField
          id="newPassword"
          label={translateKey(AK.newPasswordLabel)}
          placeholder={translateKey(AK.newPasswordPlaceholder)}
          value={form.newPassword}
          onChange={handleChange("newPassword")}
          onBlur={handleBlur("newPassword")}
          error={touched.newPassword ? errors.newPassword : undefined}
          inputComponent={PasswordInput}
          fullWidth
          required
        />

        <FormField
          id="confirmPassword"
          label={translateKey(AK.confirmPasswordLabel)}
          placeholder={translateKey(AK.confirmPasswordPlaceholder)}
          value={form.confirmPassword}
          onChange={handleChange("confirmPassword")}
          onBlur={handleBlur("confirmPassword")}
          error={touched.confirmPassword ? errors.confirmPassword : undefined}
          inputComponent={PasswordInput}
          fullWidth
          required
        />
      </DetailGrid>

      {isDirty && (
        <div className={styles.actions}>
          <SubmitActionButton loading={mutation.isPending}>
            {translateKey(AK.changePasswordButton)}
          </SubmitActionButton>
        </div>
      )}
    </form>
  );
}
