import { type FieldValidator, type FieldValidatorMap } from "@/types";
import { type PhaseFormData, PHASE_MAX_LENGTH } from "../../entities/phase";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { isValidNoSpecialChars, validationMessage } from "@/utils";

const PHASE = LOCALE_KEYS.planning.phase;

function normalizeDateForCompare(value?: string): string | undefined {
  if (!value) return undefined;

  const trimmed = value.trim();
  if (!trimmed) return undefined;

  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;

  const compact = trimmed.replace(/\s+/g, "");

  const vnMatch = compact.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (vnMatch) {
    const day = vnMatch[1].padStart(2, "0");
    const month = vnMatch[2].padStart(2, "0");
    return `${vnMatch[3]}-${month}-${day}`;
  }

  const dashMatch = compact.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (dashMatch) {
    const day = dashMatch[1].padStart(2, "0");
    const month = dashMatch[2].padStart(2, "0");
    return `${dashMatch[3]}-${month}-${day}`;
  }

  const timestamp = Date.parse(trimmed);
  if (Number.isNaN(timestamp)) return undefined;

  return new Date(timestamp).toISOString().slice(0, 10);
}

export const validateName: FieldValidator = (value) => {
  if (!value.trim()) {
    return validationMessage.required(PHASE.labels.name);
  }

  if (!isValidNoSpecialChars(value.trim())) {
    return validationMessage.invalidCharacters(PHASE.labels.name);
  }

  if (value.length > PHASE_MAX_LENGTH.name) {
    return validationMessage.maxLength(
      PHASE.labels.name,
      PHASE_MAX_LENGTH.name,
    );
  }

  return undefined;
};

export const validateStartDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(PHASE.labels.startDate);
  }

  return undefined;
};

export const validateDueDate: FieldValidator = (value) => {
  if (!value) {
    return validationMessage.required(PHASE.labels.dueDate);
  }

  return undefined;
};

export const phaseValidators: FieldValidatorMap<PhaseFormData> = {
  name: validateName,
  startDate: validateStartDate,
  dueDate: validateDueDate,
};

export function validatePhaseFormCrossField(
  form: PhaseFormData,
): Partial<Record<keyof PhaseFormData, string>> {
  const errors: Partial<Record<keyof PhaseFormData, string>> = {};

  const startDate = normalizeDateForCompare(form.startDate);
  const dueDate = normalizeDateForCompare(form.dueDate);
  const planStartDate = normalizeDateForCompare(form.planStartDate);
  const planDueDate = normalizeDateForCompare(form.planDueDate);

  if (startDate && dueDate && dueDate < startDate) {
    errors.dueDate = validationMessage.afterDate(
      PHASE.labels.dueDate,
      PHASE.labels.startDate,
    );
  }

  if (planStartDate && startDate && startDate < planStartDate) {
    errors.startDate = translateKey(PHASE.errors.startBeforePlanStart);
  }

  if (planDueDate && dueDate && dueDate > planDueDate) {
    errors.dueDate = translateKey(PHASE.errors.dueDateAfterPlanDue);
  }

  return errors;
}
