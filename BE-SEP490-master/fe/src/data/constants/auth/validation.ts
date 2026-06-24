export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN_LENGTH = 6;
export const NAME_MIN_LENGTH = 2;
export const PHONE_MIN_LENGTH = 9;
export const PHONE_MAX_LENGTH = 11;
export const PHONE_DIGITS_PATTERN = `^\\d{${PHONE_MIN_LENGTH},${PHONE_MAX_LENGTH}}$`;
export const PHONE_DIGITS_REGEX = new RegExp(PHONE_DIGITS_PATTERN);
