import { type FieldValidator, type FieldValidatorMap } from "@/types";
import {
  type ProjectFormData,
  PROJECT_MAX_LENGTH,
} from "../../entities/project";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const PROJECT = LOCALE_KEYS.planning.project;

export const validateProjectName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(PROJECT.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(PROJECT.labels.name);
  }

  if (value.length > PROJECT_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      PROJECT.labels.name,
      PROJECT_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateProjectDescription: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(PROJECT.labels.description);
  }

  return undefined;
};

export const projectValidators: FieldValidatorMap<ProjectFormData> = {
  name: validateProjectName,
  description: validateProjectDescription,
};
