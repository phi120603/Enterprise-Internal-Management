import { type FieldValidator, type FieldValidatorMap } from "@/types";
import {
  type DepartmentFormData,
  DEPARTMENT_MAX_LENGTH,
} from "@/entities/department";
import { LOCALE_KEYS } from "@/locales";
import { validationMessage } from "@/utils";

const DEPARTMENT = LOCALE_KEYS.system.department;

export const validateName: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(DEPARTMENT.labels.name);
  }
  if (value.length > DEPARTMENT_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      DEPARTMENT.labels.name,
      DEPARTMENT_MAX_LENGTH.name,
    );
  }
  return undefined;
};

export const validateCode: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(DEPARTMENT.labels.code);
  }
  if (value.length > DEPARTMENT_MAX_LENGTH.code) {
    return validationMessage.maxLength(
      DEPARTMENT.labels.code,
      DEPARTMENT_MAX_LENGTH.code,
    );
  }
  return undefined;
};

export const validateDescription: FieldValidator = (value) => {
  if (value.length > DEPARTMENT_MAX_LENGTH.description) {
    return validationMessage.maxLength(
      DEPARTMENT.labels.description,
      DEPARTMENT_MAX_LENGTH.description,
    );
  }

  return undefined;
};

export const departmentCreateValidators: FieldValidatorMap<DepartmentFormData> =
  {
    name: validateName,
    code: validateCode,
    description: validateDescription,
  };

export const departmentUpdateValidators: FieldValidatorMap<DepartmentFormData> =
  {
    name: validateName,
    description: validateDescription,
  };
