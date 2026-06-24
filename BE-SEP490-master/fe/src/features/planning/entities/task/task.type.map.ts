import { type TaskDtoType } from "./task.dto";
import { TASK_TYPE, type TaskType } from "./task.model";
import { TASK_UI_TYPE, type TaskUiType } from "./task.ui";

export const TASK_TYPE_DTO_TO_DOMAIN: Record<TaskDtoType, TaskType> = {
  EFFORT: TASK_TYPE.effort,
  QUANTITY: TASK_TYPE.quantity,
};

export const TASK_TYPE_DOMAIN_TO_DTO: Record<TaskType, TaskDtoType> = {
  [TASK_TYPE.effort]: "EFFORT",
  [TASK_TYPE.quantity]: "QUANTITY",
};

export const TASK_TYPE_DOMAIN_TO_UI: Record<TaskType, TaskUiType> = {
  [TASK_TYPE.effort]: TASK_UI_TYPE.effort,
  [TASK_TYPE.quantity]: TASK_UI_TYPE.quantity,
};

export const TASK_TYPE_UI_TO_DOMAIN: Record<TaskUiType, TaskType> = {
  [TASK_UI_TYPE.effort]: TASK_TYPE.effort,
  [TASK_UI_TYPE.quantity]: TASK_TYPE.quantity,
};
