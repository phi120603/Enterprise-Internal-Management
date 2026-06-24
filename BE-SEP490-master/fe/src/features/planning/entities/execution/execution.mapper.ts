import {
  decimalToPercentage,
  formatDateISOToVN,
  formatDateTimeISOToVN,
  percentageToDecimal,
  roundTo,
} from "@/utils";
import {
  type ExecutionCreateDto,
  type ExecutionDto,
  type ExecutionExportDto,
} from "./execution.dto";
import { type ExecutionExportDomain } from "./execution.export";
import { type ExecutionFormData } from "./execution.form";
import { type ExecutionDomain } from "./execution.model";
import { type ExecutionUi } from "./execution.ui";

function toDateInputValue(value?: string): string {
  if (!value) return "";
  return value.slice(0, 10);
}

function toDtoNumber(value: string | number | null | undefined) {
  if (value == null || value === "") {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function mapExecutionDtoToDomain(dto: ExecutionDto): ExecutionDomain {
  return {
    id: dto.id,
    taskId: dto.taskId,
    name: dto.executionName,
    createdTime: dto.createdTime,
    progress: dto.progress,
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    note: dto.note,
    assignee: { userId: dto.assignee.userId, fullName: dto.assignee.fullName },
  };
}

export function mapExecutionDomainToUi(
  execution: ExecutionDomain,
): ExecutionUi {
  const progressValue = roundTo(decimalToPercentage(execution.progress), 2);

  return {
    id: execution.id,
    name: execution.name,
    createdTime: formatDateTimeISOToVN(execution.createdTime),
    progress: `${progressValue}%`,
    progressValue,
    startDate: formatDateISOToVN(execution.startDate),
    startDateValue: toDateInputValue(execution.startDate),
    dueDate: formatDateISOToVN(execution.dueDate),
    dueDateValue: toDateInputValue(execution.dueDate),
    note: execution.note,
    assignee: execution.assignee.fullName,
  };
}

export function mapExecutionDomainToForm(
  execution: ExecutionDomain,
  taskId = "",
  taskName = "",
  taskStartDate = "",
  taskDueDate = "",
): ExecutionFormData {
  return {
    taskId,
    taskName,
    taskStartDate,
    taskDueDate,
    name: execution.name,
    progress: String(roundTo(decimalToPercentage(execution.progress), 2)),
    startDate: toDateInputValue(execution.startDate),
    dueDate: toDateInputValue(execution.dueDate),
    note: execution.note,
  };
}

export function mapExecutionUiToForm(
  execution: ExecutionUi,
  taskId = "",
  taskName = "",
  taskStartDate = "",
  taskDueDate = "",
): ExecutionFormData {
  return {
    taskId,
    taskName,
    taskStartDate,
    taskDueDate,
    name: execution.name,
    progress:
      execution.progressValue != null ? String(execution.progressValue) : "",
    startDate: execution.startDateValue,
    dueDate: execution.dueDateValue,
    note: execution.note,
  };
}

export function mapExecutionFormToCreateDto(
  data: ExecutionFormData,
): ExecutionCreateDto {
  const dto: ExecutionCreateDto = {
    taskId: data.taskId,
    executionName: data.name,
    progress: percentageToDecimal(toDtoNumber(data.progress)),
    startDate: data.startDate,
    dueDate: data.dueDate,
    note: data.note,
  };

  return dto;
}

export function mapExecutionUiToExportDomain(
  execution: ExecutionUi,
): ExecutionExportDomain {
  return {
    id: execution.id,
    name: execution.name,
    progress: Number(execution.progress.replace(/[^\d.-]/g, "")) || 0,
    startDate: execution.startDate,
    dueDate: execution.dueDate,
    note: execution.note,
    assignee: execution.assignee,
  };
}

export function mapExecutionExportDtoToDomain(
  dto: ExecutionExportDto,
): ExecutionExportDomain {
  return {
    id: dto.id,
    name: dto.executionName,
    progress: roundTo(decimalToPercentage(dto.progress), 2),
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    note: dto.note,
    assignee: dto.assignee.fullName,
  };
}
