import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type DateRange } from "react-day-picker";

const EXECUTION = LOCALE_KEYS.planning.execution;

export type ExecutionFormData = {
  taskId: string;
  taskName: string;
  taskStartDate: string;
  taskDueDate: string;
  name: string;
  progress: string;
  startDate: string;
  dueDate: string;
  note: string;
};

export const DEFAULT_EXECUTION_FORM: ExecutionFormData = {
  taskId: "",
  taskName: "",
  taskStartDate: "",
  taskDueDate: "",
  name: "",
  progress: "0",
  startDate: "",
  dueDate: "",
  note: "",
};

export type ExecutionFilters = {
  name?: string;
  createdTime?: DateRange;
  isCompleted?: boolean;
  startDate?: DateRange;
  dueDate?: DateRange;
  assignee?: string;
};

export type ExecutionSortField =
  | "name"
  | "createdTime"
  | "progressValue"
  | "startDate"
  | "dueDate"
  | "assignee";

export const EXECUTION_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(EXECUTION.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdTime",
    label: translateKey(EXECUTION.labels.createdTime),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "progressValue",
    label: translateKey(EXECUTION.labels.progress),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "startDate",
    label: translateKey(EXECUTION.labels.startDate),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "dueDate",
    label: translateKey(EXECUTION.labels.dueDate),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "assignee",
    label: translateKey(EXECUTION.labels.assignee),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<ExecutionSortField>[];

export const EXECUTION_MAX_LENGTH = {
  name: 100,
  note: 500,
} as const;
