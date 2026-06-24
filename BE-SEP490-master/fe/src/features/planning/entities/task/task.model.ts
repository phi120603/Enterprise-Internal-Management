import { type ExecutionDomain } from "../execution";
import { type ProductivityDto } from "../productivity";

export const TASK_STATUS = {
  notStarted: "notStarted",
  inProgress: "inProgress",
  done: "done",
  doneLate: "doneLate",
  delayed: "delayed",
} as const;

export type TaskStatus = (typeof TASK_STATUS)[keyof typeof TASK_STATUS];

export const TASK_TYPE = {
  effort: "effort",
  quantity: "quantity",
} as const;

export type TaskType = (typeof TASK_TYPE)[keyof typeof TASK_TYPE];

export type TaskDomain = {
  id: string;
  phaseId: string;
  name: string;
  createdTime: string;
  type: TaskType;
  status: TaskStatus;
  startDate: string;
  dueDate: string;
  note: string;
  plannedValue: number;
  plannedQuantity: number;
  productivitySnapshot?: number;
  workingHoursSnapshot?: number;
  progress: number;
  ev: number;
  canCreateExecution: boolean;
  executionCount: number;
  executions: ExecutionDomain[];
  productivity?: ProductivityDto;
  assignees: { id: string; name: string }[];
};
