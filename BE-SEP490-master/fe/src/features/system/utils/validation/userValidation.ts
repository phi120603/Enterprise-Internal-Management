import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type UserFormData, USER_MAX_LENGTH } from "@/entities/user";
import { LOCALE_KEYS } from "@/locales";
import {
  isValidEmailFormat,
  isValidPhoneDigits,
  isValidNoSpecialChars,
  validationMessage,
} from "@/utils";

const USER = LOCALE_KEYS.system.user;

export const validateUserName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(USER.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(USER.labels.name);
  }

  if (value.length > USER_MAX_LENGTH.userName) {
    return validationMessage.maxLength(
      USER.labels.name,
      USER_MAX_LENGTH.userName,
    );
  }

  return undefined;
};

export const validateFullName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(USER.labels.fullName);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(USER.labels.fullName);
  }

  if (value.length > USER_MAX_LENGTH.fullName) {
    return validationMessage.maxLength(
      USER.labels.fullName,
      USER_MAX_LENGTH.fullName,
    );
  }

  return undefined;
};

export const validateCitizenId: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(USER.labels.citizenId);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(USER.labels.citizenId);
  }

  if (value.length > USER_MAX_LENGTH.citizenId) {
    return validationMessage.maxLength(
      USER.labels.citizenId,
      USER_MAX_LENGTH.citizenId,
    );
  }

  return undefined;
};

export const validateEmail: FieldValidator = (value) => {
  if (!value || value.trim() === "") {
    return validationMessage.required(USER.labels.email);
  }

  if (value.length > USER_MAX_LENGTH.email) {
    return validationMessage.maxLength(
      USER.labels.email,
      USER_MAX_LENGTH.email,
    );
  }

  if (!isValidEmailFormat(value)) {
    return validationMessage.invalidEmail(USER.labels.email);
  }

  return undefined;
};

export const validateAddress: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(USER.labels.address);
  }

  return undefined;
};

export const validatePhone: FieldValidator = (value) => {
  if (!value || value.trim() === "") {
    return validationMessage.required(USER.labels.phone);
  }

  if (!isValidPhoneDigits(value)) {
    return validationMessage.invalidPhone(USER.labels.phone);
  }

  if (value.length > USER_MAX_LENGTH.phone) {
    return validationMessage.maxLength(
      USER.labels.phone,
      USER_MAX_LENGTH.phone,
    );
  }

  return undefined;
};

export const validateDepartmentRoles: FieldValidator<
  UserFormData["departmentRoles"]
> = (value) => {
  if (!value || value.length === 0) {
    return validationMessage.required(USER.labels.departmentRoles);
  }

  return undefined;
};

export const validateUserStatus: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(USER.labels.status);
  }

  return undefined;
};

export const userValidators: FieldValidatorMap<UserFormData> = {
  userName: validateUserName,
  fullName: validateFullName,
  citizenId: validateCitizenId,
  email: validateEmail,
  address: validateAddress,
  phone: validatePhone,
  departmentRoles: validateDepartmentRoles,
};

export const userUpdateValidators: FieldValidatorMap<UserFormData> = {
  ...userValidators,
  userStatus: validateUserStatus,
};
