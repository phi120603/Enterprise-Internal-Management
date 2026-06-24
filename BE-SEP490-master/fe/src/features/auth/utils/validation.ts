import {
  PASSWORD_MIN_LENGTH,
  NAME_MIN_LENGTH,
} from "@/data/constants/auth/validation";
import { type FieldValidator } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import {
  isValidEmailFormat,
  isValidNoSpecialChars,
  validationMessage,
} from "@/utils";

const CK = LOCALE_KEYS.common;
const AUTH = LOCALE_KEYS.auth;

export const validateEmail: FieldValidator = (email) => {
  if (!email || email.trim() === "") {
    return validationMessage.required(AUTH.emailLabel);
  }

  if (!isValidEmailFormat(email)) {
    return validationMessage.invalidEmail(AUTH.emailLabel);
  }

  return undefined;
};

export const validatePassword: FieldValidator = (password) => {
  if (!password) {
    return validationMessage.required(AUTH.passwordLabel);
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    return validationMessage.minLength(AUTH.passwordLabel, PASSWORD_MIN_LENGTH);
  }

  return undefined;
};

export const validateName: FieldValidator = (name) => {
  if (!name || name.trim() === "") {
    return validationMessage.required(CK.name);
  }

  if (!isValidNoSpecialChars(name.trim())) {
    return validationMessage.invalidCharacters(CK.name);
  }

  if (name.length < NAME_MIN_LENGTH) {
    return validationMessage.minLength(CK.name, NAME_MIN_LENGTH);
  }

  return undefined;
};
