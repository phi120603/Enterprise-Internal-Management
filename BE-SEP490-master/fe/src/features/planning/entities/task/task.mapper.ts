import {
  assertMapped,
  decimalToPercentage,
  formatDateTimeISOToVN,
  roundTo,
} from "@/utils";
import { mapExecutionDomainToUi, mapExecutionDtoToDomain } from "../execution";
import {
  type TaskCreateDto,
  type TaskDto,
  type TaskDtoType,
  type TaskExportDto,
  type TaskUpdateDto,
} from "./task.dto";
import { formatDateISOToVN } from "@/utils";
import { type TaskExportDomain } from "./task.export";
import { type TaskFormData } from "./task.form";
import { type TaskDomain, TASK_TYPE } from "./task.model";
import {
  TASK_STATUS_DOMAIN_TO_UI,
  TASK_STATUS_DTO_TO_DOMAIN,
} from "./task.status.map";
import {
  TASK_TYPE_DOMAIN_TO_UI,
  TASK_TYPE_DTO_TO_DOMAIN,
} from "./task.type.map";
import { type TaskUi } from "./task.ui";

function getTaskExecutionDomains(executions: TaskDto["executions"]) {
  return executions.map(mapExecutionDtoToDomain);
}

function toDtoNumber(value: string | number | null | undefined) {
  if (value == null || value === "") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/** DTO -> Domain */
export function mapTaskDtoToDomain(dto: TaskDto): TaskDomain {
  const executions = getTaskExecutionDomains(dto.executions);

  return {
    id: dto.id,
    phaseId: dto.phaseId,
    name: dto.taskName,
    createdTime: dto.createdTime,
    type: assertMapped(
      TASK_TYPE_DTO_TO_DOMAIN[dto.taskType],
      `Unknown task type from DTO: ${dto.taskType}`,
    ),
    status: assertMapped(
      TASK_STATUS_DTO_TO_DOMAIN[dto.taskStatus],
      `Unknown task status from DTO: ${dto.taskStatus}`,
    ),
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    note: dto.note,
    plannedValue: dto.plannedValue,
    plannedQuantity: dto.plannedQuantity,
    productivitySnapshot: dto.productivitySnapshot,
    workingHoursSnapshot: dto.workingHoursSnapshot,
    progress: dto.progress,
    ev: dto.ev,
    canCreateExecution: dto.canCreateExecution,
    executionCount: executions.length,
    executions,
    ...(dto.productivityConfig ? { productivity: dto.productivityConfig } : {}),
    assignees: dto.assignees.map((a) => ({
      id: String(a.userId),
      name: a.fullName,
    })),
  };
}

/* Domain -> UI */
export function mapTaskDomainToUi(task: TaskDomain): TaskUi {
  const progressValue = roundTo(decimalToPercentage(task.progress), 2);

  return {
    id: task.id,
    name: task.name,
    createdTime: formatDateTimeISOToVN(task.createdTime),
    type: assertMapped(
      TASK_TYPE_DOMAIN_TO_UI[task.type],
      `Unknown task type for UI: ${task.type}`,
    ),
    taskTypeValue: task.type === TASK_TYPE.effort ? "EFFORT" : "QUANTITY",
    status: assertMapped(
      TASK_STATUS_DOMAIN_TO_UI[task.status],
      `Unknown task status for UI: ${task.status}`,
    ),
    startDate: formatDateISOToVN(task.startDate),
    rawStartDate: task.startDate,
    dueDate: formatDateISOToVN(task.dueDate),
    rawDueDate: task.dueDate,
    note: task.note,
    plannedValue: String(task.plannedValue),
    rawPlannedValue: String(task.plannedValue),
    plannedQuantity: String(task.plannedQuantity),
    rawPlannedQuantity: String(task.plannedQuantity),
    canCreateExecution: task.canCreateExecution,
    progress: `${progressValue}%`,
    executionCount: String(task.executionCount),
    executions: task.executions.map(mapExecutionDomainToUi),
    ...(task.productivity ? { productivity: task.productivity } : {}),
    assigneeIds: task.assignees.map((a) => a.id),
    assignees: task.assignees,
  };
}

/* Domain -> FormData */
export function mapTaskDomainToForm(task: TaskDomain): TaskFormData {
  return {
    phaseId: "",
    phaseName: "",
    phaseStartDate: "",
    phaseDueDate: "",
    name: task.name,
    startDate: task.startDate,
    dueDate: task.dueDate,
    taskType: task.type === TASK_TYPE.effort ? "EFFORT" : "QUANTITY",
    plannedValue: String(task.plannedValue),
    plannedQuantity: String(task.plannedQuantity),
    note: task.note,
    productivity: task.productivity
      ? String(task.productivity.productivity)
      : "",
    unit: task.productivity?.unit ?? "",
    workingHoursPerDay: task.productivity
      ? String(task.productivity.workingHoursPerDay)
      : "",
    assignees: task.assignees.map((a) => a.id),
  };
}

/* FormData -> DTO */
export function mapTaskFormToCreateDto(data: TaskFormData): TaskCreateDto {
  const isEffort = data.taskType === "EFFORT";
  const hasPlannedValue = String(data.plannedValue).trim() !== "";
  const hasPlannedQuantity = String(data.plannedQuantity).trim() !== "";

  const dto: TaskCreateDto = {
    phaseId: data.phaseId,
    taskName: data.name,
    startDate: data.startDate,
    dueDate: data.dueDate,
    taskType: data.taskType as TaskDtoType,
    note: data.note,
    assignees: data.assignees,
  };

  if (!isEffort) {
    dto.productivityConfig = {
      productivity: toDtoNumber(data.productivity),
      unit: data.unit,
      workingHoursPerDay: toDtoNumber(data.workingHoursPerDay),
    };
  }

  if (isEffort && hasPlannedValue) {
    dto.plannedValue = toDtoNumber(data.plannedValue);
  }

  if (!isEffort && hasPlannedQuantity) {
    dto.plannedQuantity = toDtoNumber(data.plannedQuantity);
  }

  return dto;
}

export function mapTaskFormToUpdateDto(data: TaskFormData): TaskUpdateDto {
  const isEffort = data.taskType === "EFFORT";
  const hasPlannedValue = String(data.plannedValue).trim() !== "";
  const hasPlannedQuantity = String(data.plannedQuantity).trim() !== "";

  const dto: TaskUpdateDto = {
    taskName: data.name,
    startDate: data.startDate,
    dueDate: data.dueDate,
    note: data.note,
    assignees: data.assignees,
  };

  if (isEffort && hasPlannedValue) {
    dto.plannedValue = toDtoNumber(data.plannedValue);
  }

  if (!isEffort && hasPlannedQuantity) {
    dto.plannedQuantity = toDtoNumber(data.plannedQuantity);
  }

  return dto;
}

/* DTO -> Domain (Export) */
export function mapTaskExportDtoToDomain(dto: TaskExportDto): TaskExportDomain {
  return {
    id: dto.id,
    name: dto.taskName,
    type: dto.taskType,
    status: assertMapped(
      TASK_STATUS_DTO_TO_DOMAIN[dto.taskStatus],
      `Unknown task status from DTO: ${dto.taskStatus}`,
    ),
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    plannedValue: dto.plannedValue,
    plannedQuantity: dto.plannedQuantity,
    progress: dto.progress,
    executions: Array.isArray(dto.executions)
      ? dto.executions.length
      : (dto.executions ?? 0),
  };
}
