import { useState, type ChangeEvent } from "react";
import { validatePassword } from "@/features/auth/utils";
import { validationMessage } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useImageInputFlow } from "@/hooks/ui";
import { type UserFormData } from "@/entities/user";

const AK = LOCALE_KEYS.auth;

export type PasswordFormFields = {
  password: string;
  confirmPassword: string;
};

type PasswordErrors = Partial<Record<keyof PasswordFormFields, string>>;
type PasswordTouched = Partial<Record<keyof PasswordFormFields, boolean>>;

export type CreateUserFormExtras = {
  password?: string;
  file?: Blob | null;
};

type UseCreateUserFormParams = {
  onSubmit: (data: UserFormData, extras: CreateUserFormExtras) => void;
  onClearApiError?: () => void;
};

function validatePasswordFields(fields: PasswordFormFields): PasswordErrors {
  const result: PasswordErrors = {};
  const pwdErr = validatePassword(fields.password);
  if (pwdErr) result.password = pwdErr;
  if (!fields.confirmPassword.trim()) {
    result.confirmPassword = validationMessage.required(
      AK.confirmPasswordLabel,
    );
  } else if (fields.confirmPassword !== fields.password) {
    result.confirmPassword = translateKey(AK.errors.passwordConfirmMismatch);
  }
  return result;
}

export function useCreateUserForm({
  onSubmit,
  onClearApiError,
}: UseCreateUserFormParams) {
  const [pwdForm, setPwdForm] = useState<PasswordFormFields>({
    password: "",
    confirmPassword: "",
  });
  const [pwdErrors, setPwdErrors] = useState<PasswordErrors>({});
  const [pwdTouched, setPwdTouched] = useState<PasswordTouched>({});

  const imageInputFlow = useImageInputFlow();

  const handlePwdChange =
    (field: keyof PasswordFormFields) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      onClearApiError?.();
      const next = { ...pwdForm, [field]: e.target.value };
      setPwdForm(next);
      if (pwdTouched[field]) {
        setPwdErrors(validatePasswordFields(next));
      }
    };

  const handlePwdBlur = (field: keyof PasswordFormFields) => () => {
    setPwdTouched((prev) => ({ ...prev, [field]: true }));
    setPwdErrors(validatePasswordFields(pwdForm));
  };

  function handleCapture(blob: Blob, url: string) {
    onClearApiError?.();
    imageInputFlow.handleCapture(blob, url);
  }

  function handleUpload(blob: Blob, url: string) {
    onClearApiError?.();
    imageInputFlow.handleUpload(blob, url);
  }

  function validateCreateFields(): boolean {
    const nextPwdErrors = validatePasswordFields(pwdForm);
    setPwdErrors(nextPwdErrors);
    setPwdTouched({ password: true, confirmPassword: true });
    return Object.keys(nextPwdErrors).length === 0;
  }

  /** Called by UserForm once its own profile/dept validation passes. */
  function handleUserFormSubmit(data: UserFormData) {
    if (!validateCreateFields()) return;
    onSubmit(data, {
      password: pwdForm.password,
      file: imageInputFlow.imageFile,
    });
  }

  return {
    pwdForm,
    pwdErrors,
    pwdTouched,
    handlePwdChange,
    handlePwdBlur,
    imageInputFlow,
    handleCapture,
    handleUpload,
    validateCreateFields,
    handleUserFormSubmit,
  };
}
