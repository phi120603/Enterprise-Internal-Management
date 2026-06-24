import { isValid, parse, startOfDay } from "date-fns";
import { TEXT_TONES, type TextTone } from "@/components/typography/text";
import { PLAN_UI_STATUS, type PlanUiStatus } from "../entities/plan";
import { PHASE_UI_STATUS, type PhaseUiStatus } from "../entities/phase";
import { TASK_UI_STATUS, type TaskUiStatus } from "../entities/task";

function parsePlanningDate(value?: string) {
  if (!value) {
    return undefined;
  }

  const trimmedValue = value.trim();
  if (!trimmedValue) {
    return undefined;
  }

  if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmedValue)) {
    const parsedValue = parse(trimmedValue, "dd/MM/yyyy", new Date());
    return isValid(parsedValue) ? parsedValue : undefined;
  }

  const parsedValue = new Date(trimmedValue);
  return Number.isNaN(parsedValue.getTime()) ? undefined : parsedValue;
}

function getPlanningDateTone(
  value: string,
  shouldHighlight: boolean,
): TextTone | undefined {
  if (!shouldHighlight) {
    return undefined;
  }

  const parsedDate = parsePlanningDate(value);
  if (!parsedDate) {
    return undefined;
  }

  return startOfDay(new Date()) > startOfDay(parsedDate)
    ? TEXT_TONES.danger
    : undefined;
}

export function getPlanStatusTone(status: PlanUiStatus): TextTone | undefined {
  switch (status) {
    case PLAN_UI_STATUS.done:
      return TEXT_TONES.success;
    default:
      return undefined;
  }
}

export function getPhaseStatusTone(
  status: PhaseUiStatus,
): TextTone | undefined {
  switch (status) {
    case PHASE_UI_STATUS.done:
      return TEXT_TONES.success;
    default:
      return undefined;
  }
}

export function getTaskStatusTone(status: TaskUiStatus): TextTone | undefined {
  switch (status) {
    case TASK_UI_STATUS.done:
      return TEXT_TONES.success;
    case TASK_UI_STATUS.doneLate:
      return TEXT_TONES.danger;
    case TASK_UI_STATUS.delayed:
      return TEXT_TONES.danger;
    default:
      return TEXT_TONES.warning;
  }
}

export function getPlanStartDateTone(
  startDate: string,
  status: PlanUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(startDate, status === PLAN_UI_STATUS.notStarted);
}

export function getPlanDueDateTone(
  dueDate: string,
  status: PlanUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(dueDate, status !== PLAN_UI_STATUS.done);
}

export function getPhaseStartDateTone(
  startDate: string,
  status: PhaseUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(startDate, status === PHASE_UI_STATUS.notStarted);
}

export function getPhaseDueDateTone(
  dueDate: string,
  status: PhaseUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(dueDate, status !== PHASE_UI_STATUS.done);
}

export function getTaskStartDateTone(
  startDate: string,
  status: TaskUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(startDate, status === TASK_UI_STATUS.notStarted);
}

export function getTaskDueDateTone(
  dueDate: string,
  status: TaskUiStatus,
): TextTone | undefined {
  return getPlanningDateTone(dueDate, status !== TASK_UI_STATUS.done);
}

export function getExecutionStartDateTone(
  startDate: string,
  progressValue: number | null,
): TextTone | undefined {
  return getPlanningDateTone(startDate, (progressValue ?? 0) <= 0);
}

export function getExecutionDueDateTone(
  dueDate: string,
  progressValue: number | null,
): TextTone | undefined {
  return getPlanningDateTone(dueDate, (progressValue ?? 0) < 100);
}
