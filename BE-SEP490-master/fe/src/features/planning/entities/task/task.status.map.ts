import { type TaskDtoStatusExtended } from "./task.dto";
import { TASK_STATUS, type TaskStatus } from "./task.model";
import { TASK_UI_STATUS, type TaskUiStatus } from "./task.ui";

export const TASK_STATUS_DTO_TO_DOMAIN: Record<
  TaskDtoStatusExtended,
  TaskStatus
> = {
  NOT_STARTED: TASK_STATUS.notStarted,
  IN_PROGRESS: TASK_STATUS.inProgress,
  DONE: TASK_STATUS.done,
  DONE_LATE: TASK_STATUS.doneLate,
  DELAYED: TASK_STATUS.delayed,
};

export const TASK_STATUS_DOMAIN_TO_DTO: Record<
  TaskStatus,
  TaskDtoStatusExtended
> = {
  [TASK_STATUS.notStarted]: "NOT_STARTED",
  [TASK_STATUS.inProgress]: "IN_PROGRESS",
  [TASK_STATUS.done]: "DONE",
  [TASK_STATUS.doneLate]: "DONE_LATE",
  [TASK_STATUS.delayed]: "DELAYED",
};

export const TASK_STATUS_DOMAIN_TO_UI: Record<TaskStatus, TaskUiStatus> = {
  [TASK_STATUS.notStarted]: TASK_UI_STATUS.notStarted,
  [TASK_STATUS.inProgress]: TASK_UI_STATUS.inProgress,
  [TASK_STATUS.done]: TASK_UI_STATUS.done,
  [TASK_STATUS.doneLate]: TASK_UI_STATUS.doneLate,
  [TASK_STATUS.delayed]: TASK_UI_STATUS.delayed,
};

export const TASK_STATUS_UI_TO_DOMAIN: Record<TaskUiStatus, TaskStatus> = {
  [TASK_UI_STATUS.notStarted]: TASK_STATUS.notStarted,
  [TASK_UI_STATUS.inProgress]: TASK_STATUS.inProgress,
  [TASK_UI_STATUS.done]: TASK_STATUS.done,
  [TASK_UI_STATUS.doneLate]: TASK_STATUS.doneLate,
  [TASK_UI_STATUS.delayed]: TASK_STATUS.delayed,
};
