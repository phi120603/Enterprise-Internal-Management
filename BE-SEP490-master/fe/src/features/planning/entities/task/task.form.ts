import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type TaskDtoType } from "./task.dto";
import { type DateRange } from "react-day-picker";
import { type TaskUiStatus, type TaskUiType } from "./task.ui";

const TASK = LOCALE_KEYS.planning.task;

export type TaskFormData = {
  phaseId: string;
  phaseName: string;
  phaseStartDate: string;
  phaseDueDate: string;
  name: string;
  startDate: string;
  dueDate: string;
  taskType: TaskDtoType | "";
  plannedValue: string;
  plannedQuantity: string;
  note: string;
  productivity: string;
  unit: string;
  workingHoursPerDay: string;
  assignees: string[];
};

export const DEFAULT_TASK_FORM: TaskFormData = {
  phaseId: "",
  phaseName: "",
  phaseStartDate: "",
  phaseDueDate: "",
  name: "",
  startDate: "",
  dueDate: "",
  taskType: "",
  plannedValue: "",
  plannedQuantity: "",
  note: "",
  productivity: "",
  unit: "",
  workingHoursPerDay: "",
  assignees: [],
};

export const TASK_TYPE_OPTIONS: { value: TaskDtoType; label: string }[] = [
  { value: "EFFORT", label: "Tính theo ngày công" },
  { value: "QUANTITY", label: "Tính theo sản lượng" },
];

export type TaskFilters = {
  name?: string;
  type?: TaskUiType;
  status?: TaskUiStatus;
  createdTime?: DateRange;
  startDate?: DateRange;
  dueDate?: DateRange;
  executionCount?: number;
  assigneeIds?: string[];
};

export type TaskSortField =
  | "name"
  | "type"
  | "status"
  | "createdTime"
  | "startDate"
  | "dueDate"
  | "executionCount";

export const TASK_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(TASK.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "type",
    label: translateKey(TASK.labels.type),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "status",
    label: translateKey(TASK.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "createdTime",
    label: translateKey(TASK.labels.createdTime),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "startDate",
    label: translateKey(TASK.labels.startDate),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "dueDate",
    label: translateKey(TASK.labels.dueDate),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "executionCount",
    label: translateKey(TASK.labels.executions),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<TaskSortField>[];

export const TASK_MAX_LENGTH = {
  name: 100,
  note: 500,
} as const;
