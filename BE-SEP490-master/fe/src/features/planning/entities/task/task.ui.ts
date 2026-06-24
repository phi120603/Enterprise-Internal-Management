import { type ExecutionUi } from "../execution";
import { type ProductivityDto } from "../productivity";
import { type TaskDtoType } from "./task.dto";

export const TASK_UI_STATUS = {
  notStarted: "Chưa bắt đầu",
  inProgress: "Đang thực hiện",
  done: "Hoàn thành",
  doneLate: "Hoàn thành trễ",
  delayed: "Trễ hạn",
} as const;

export type TaskUiStatus = (typeof TASK_UI_STATUS)[keyof typeof TASK_UI_STATUS];

export const TASK_UI_TYPE = {
  effort: "Tính theo ngày công",
  quantity: "Tính theo sản lượng",
} as const;

export type TaskUiType = (typeof TASK_UI_TYPE)[keyof typeof TASK_UI_TYPE];

export type TaskUi = {
  id: string;
  name: string;
  createdTime: string;
  type: TaskUiType;
  taskTypeValue: TaskDtoType;
  status: TaskUiStatus;
  startDate: string;
  rawStartDate: string;
  dueDate: string;
  rawDueDate: string;
  note: string;
  plannedValue: string;
  rawPlannedValue: string;
  plannedQuantity: string;
  rawPlannedQuantity: string;
  canCreateExecution: boolean;
  progress: string;
  executionCount: string;
  executions: ExecutionUi[];
  productivity?: ProductivityDto;
  assigneeIds: string[];
  assignees: { id: string; name: string }[];
};
