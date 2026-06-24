import { type FieldErrors, type FieldValidatorMap } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey, translateKeyWithParams } from "@/lib";
import {
  PHONE_MIN_LENGTH,
  PHONE_MAX_LENGTH,
  PHONE_DIGITS_PATTERN,
  PHONE_DIGITS_REGEX,
  EMAIL_REGEX,
} from "@/data/constants/auth/validation";
export { PHONE_MIN_LENGTH, PHONE_MAX_LENGTH, PHONE_DIGITS_PATTERN, PHONE_DIGITS_REGEX, EMAIL_REGEX };

const CK = LOCALE_KEYS.common;

export function validateFields<T>(
  values: T,
  validators: FieldValidatorMap<T>,
): FieldErrors<T> {
  const errors: FieldErrors<T> = {};

  for (const key of Object.keys(validators) as (keyof T)[]) {
    const validator = validators[key];
    if (!validator) continue;

    const error = validator(values[key]);
    if (error) errors[key] = error;
  }

  return errors;
}

export const validationMessage = {
  required: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.required, {
      field: translateKey(fieldKey),
    }),

  maxLength: (fieldKey: string, max: number) =>
    translateKeyWithParams(CK.validation.maxLength, {
      field: translateKey(fieldKey),
      max,
    }),

  minLength: (fieldKey: string, min: number) =>
    translateKeyWithParams(CK.validation.minLength, {
      field: translateKey(fieldKey),
      min,
    }),

  invalidEmail: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.invalidEmail, {
      field: translateKey(fieldKey),
    }),

  invalidPhone: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.invalidPhone, {
      field: translateKey(fieldKey),
    }),

  greaterThan: (fieldKey: string, value: number) =>
    translateKeyWithParams(CK.validation.greaterThan, {
      field: translateKey(fieldKey),
      value,
    }),

  invalidNumber: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.invalidNumber, {
      field: translateKey(fieldKey),
    }),

  richTextRequired: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.richTextRequired, {
      field: translateKey(fieldKey),
    }),

  afterDate: (fieldKey: string, otherFieldKey: string) =>
    translateKeyWithParams(CK.validation.afterDate, {
      field: translateKey(fieldKey),
      other: translateKey(otherFieldKey),
    }),

  todayOrAfter: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.todayOrAfter, {
      field: translateKey(fieldKey),
    }),

  afterToday: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.afterToday, {
      field: translateKey(fieldKey),
    }),

  maxValue: (fieldKey: string, value: number) =>
    translateKeyWithParams(CK.validation.maxValue, {
      field: translateKey(fieldKey),
      value,
    }),

  invalidCharacters: (fieldKey: string) =>
    translateKeyWithParams(CK.validation.invalidCharacters, {
      field: translateKey(fieldKey),
    }),
};

export function isValidEmailFormat(value: string): boolean {
  return EMAIL_REGEX.test(value);
}

/** Returns true when the string contains no special characters.
 *  Allows: letters (including accented/Unicode), digits, spaces, hyphens, underscores.
 */
const NO_SPECIAL_CHARS_PATTERN = /^[\p{L}\p{N}\s\-_]+$/u;

export function isValidNoSpecialChars(value: string): boolean {
  return NO_SPECIAL_CHARS_PATTERN.test(value);
}

export function isValidPhoneDigits(
  value: string,
  minLength = PHONE_MIN_LENGTH,
  maxLength = PHONE_MAX_LENGTH,
): boolean {
  const normalizedValue = value.trim();

  if (minLength === 9 && maxLength === 11) {
    return PHONE_DIGITS_REGEX.test(normalizedValue);
  }

  const phonePattern = new RegExp(`^[0-9]{${minLength},${maxLength}}$`);
  return phonePattern.test(normalizedValue);
}
