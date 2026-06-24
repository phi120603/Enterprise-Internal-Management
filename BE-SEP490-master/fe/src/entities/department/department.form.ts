import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { DEPARTMENT_STATUS, type DepartmentStatus } from "./department.model";

const SYSTEM = LOCALE_KEYS.system;

export type DepartmentFormData = {
  name: string;
  code: string;
  description: string;
  status: DepartmentStatus;
};

export const DEFAULT_DEPARTMENT_FORM: DepartmentFormData = {
  name: "",
  code: "",
  description: "",
  status: DEPARTMENT_STATUS.active,
};

export type DepartmentFilters = {
  name?: string;
  status?: DepartmentStatus;
};

export type DepartmentSortField = "name" | "status";

export const DEPARTMENT_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(SYSTEM.department.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "status",
    label: translateKey(SYSTEM.department.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
] satisfies SortConfig<DepartmentSortField>[];

export const DEPARTMENT_MAX_LENGTH = {
  name: 100,
  code: 20,
  description: 500,
} as const;
