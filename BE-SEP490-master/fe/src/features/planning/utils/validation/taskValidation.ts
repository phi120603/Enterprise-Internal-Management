import {
  type FieldValidator,
  type FieldValidatorMap,
  type Validator,
} from "@/types";
import { type TaskFormData, TASK_MAX_LENGTH } from "../../entities/task";
import { translateKey } from "@/lib";
import {
  validateProductivityValue,
  validateProductivityUnit,
  validateProductivityWorkingHoursPerDay,
} from "../../entities/productivity";
import { LOCALE_KEYS } from "@/locales";
import { isValidNoSpecialChars, validationMessage } from "@/utils";
import { DOUBLE_MAX } from "@/data/constants/numeric-limits";
import { validateFields } from "@/utils";

const TASK = LOCALE_KEYS.planning.task;
const PHASE = LOCALE_KEYS.planning.phase;
const CK = LOCALE_KEYS.common;

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(TASK.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(TASK.labels.name);
  }

  if (value.length > TASK_MAX_LENGTH.name) {
    return validationMessage.maxLength(TASK.labels.name, TASK_MAX_LENGTH.name);
  }

  return undefined;
};

export const validateTaskType: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(TASK.labels.type);
  }
  return undefined;
};

export const validateTaskStartDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(TASK.labels.startDate);
  }
  return undefined;
};

export const validateTaskDueDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(TASK.labels.dueDate);
  }
  return undefined;
};

export const validateTaskNote: FieldValidator = (value) => {
  if (!value || !value.trim()) {
    return validationMessage.required(CK.notes);
  }

  if (value.length > TASK_MAX_LENGTH.note) {
    return validationMessage.maxLength(CK.notes, TASK_MAX_LENGTH.note);
  }

  return undefined;
};

export const validateTaskPlannedValue: FieldValidator = (value) => {
  if (!String(value).trim()) {
    return validationMessage.required(TASK.labels.plannedValue);
  }
  const num = Number(value);
  if (isNaN(num) || num <= 0) {
    return validationMessage.greaterThan(TASK.labels.plannedValue, 0);
  }
  if (num > DOUBLE_MAX) {
    return validationMessage.maxValue(TASK.labels.plannedValue, DOUBLE_MAX);
  }
  return undefined;
};

export const validateTaskWeight: FieldValidator = (value) => {
  if (!String(value).trim()) {
    return validationMessage.required(PHASE.labels.weight);
  }
  const num = Number(value);
  if (isNaN(num) || num <= 0) {
    return validationMessage.greaterThan(PHASE.labels.weight, 0);
  }
  if (num > DOUBLE_MAX) {
    return validationMessage.maxValue(PHASE.labels.weight, DOUBLE_MAX);
  }
  return undefined;
};

export const validateTaskPlannedQuantity: FieldValidator = (value) => {
  if (!String(value).trim()) {
    return validationMessage.required(TASK.labels.plannedQuantity);
  }
  const num = Number(value);
  if (isNaN(num) || num <= 0) {
    return validationMessage.greaterThan(TASK.labels.plannedQuantity, 0);
  }
  return undefined;
};

export const validateTaskAssignees: Validator<string[]> = (value) => {
  if (value.length === 0) {
    return validationMessage.required(TASK.labels.assignees);
  }

  return undefined;
};

export const taskValidators: FieldValidatorMap<TaskFormData> = {
  name: validateName,
  taskType: validateTaskType,
  startDate: validateTaskStartDate,
  dueDate: validateTaskDueDate,
  plannedValue: validateTaskPlannedValue,
  plannedQuantity: validateTaskPlannedQuantity,
  note: validateTaskNote,
  assignees: validateTaskAssignees,
  productivity: validateProductivityValue,
  unit: validateProductivityUnit,
  workingHoursPerDay: validateProductivityWorkingHoursPerDay,
};

type ValidateTaskFormOptions = {
  validateProductivity?: boolean;
};

export function validateTaskForm(
  form: TaskFormData,
  options: ValidateTaskFormOptions = {},
): Partial<Record<keyof TaskFormData, string>> {
  const { validateProductivity = true } = options;
  const errors = {
    ...validateFields(form, taskValidators),
    ...validateTaskFormCrossField(form),
  };

  if (!validateProductivity) {
    delete errors.productivity;
    delete errors.unit;
    delete errors.workingHoursPerDay;
  }

  if (form.taskType === "QUANTITY") {
    delete errors.plannedValue;
  }

  if (form.taskType === "EFFORT") {
    delete errors.plannedQuantity;
  }

  return errors;
}

export function validateTaskFormCrossField(
  form: TaskFormData,
): Partial<Record<keyof TaskFormData, string>> {
  const errors: Partial<Record<keyof TaskFormData, string>> = {};

  if (form.startDate && form.dueDate && form.dueDate < form.startDate) {
    errors.dueDate = validationMessage.afterDate(
      TASK.labels.dueDate,
      TASK.labels.startDate,
    );
  }

  if (
    form.phaseStartDate &&
    form.startDate &&
    form.startDate < form.phaseStartDate
  ) {
    errors.startDate = translateKey(TASK.errors.outsidePhaseRange);
  }

  if (form.phaseDueDate && form.dueDate && form.dueDate > form.phaseDueDate) {
    errors.dueDate = translateKey(TASK.errors.outsidePhaseRange);
  }

  return errors;
}
