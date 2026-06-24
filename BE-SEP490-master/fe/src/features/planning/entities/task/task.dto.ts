import { type ExecutionDto } from "../execution";
import { type ProductivityDto } from "../productivity";
import { type ProductivityCreateDto } from "../productivity/productivity.dto";

export type TaskDtoStatus = "NOT_STARTED" | "IN_PROGRESS" | "DONE";

export type TaskDtoStatusExtended = TaskDtoStatus | "DONE_LATE" | "DELAYED";

export type TaskDtoType = "EFFORT" | "QUANTITY";

export type TaskAssigneeDto = {
  userId: string;
  fullName: string;
};

export type TaskDto = {
  id: string;
  phaseId: string;
  taskName: string;
  note: string;
  taskType: TaskDtoType;
  taskStatus: TaskDtoStatusExtended;

  createdTime: string;
  startDate: string;
  dueDate: string;

  plannedValue: number;
  plannedQuantity: number;
  productivitySnapshot?: number;
  workingHoursSnapshot?: number;

  progress: number;
  ev: number;

  productivityConfig?: ProductivityDto;
  executions: ExecutionDto[];
  assignees: TaskAssigneeDto[];

  canCreateExecution: boolean;
};

export type TaskCreateDto = {
  phaseId: string;
  taskName: string;
  startDate: string;
  dueDate: string;
  taskType: TaskDtoType;
  plannedValue?: number;
  plannedQuantity?: number;
  note: string;
  productivityConfig?: ProductivityCreateDto;
  assignees: string[];
};

export type TaskUpdateDto = {
  taskName: string;
  startDate: string;
  dueDate: string;
  note: string;
  plannedValue?: number;
  plannedQuantity?: number;
  assignees: string[];
};

export type TaskExportDto = Omit<TaskDto, "executions"> & {
  taskDescription: string;
  executions: ExecutionDto[] | number;
};
