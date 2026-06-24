import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { PLAN_TYPE, type PlanType } from "./plan.model";

const PLAN = LOCALE_KEYS.planning.plan;

export type PlanFormData = {
  name: string;
  description: string;
  startDate: string;
  dueDate: string;
  target: string;
  planType: PlanType;
  designPlanId: string;
  designPlanStartDate: string;
  designPlanDueDate: string;
  projectId: string;
  projectName: string;
};

export const DEFAULT_PLAN_FORM: PlanFormData = {
  name: "",
  description: "",
  startDate: "",
  dueDate: "",
  target: "",
  planType: PLAN_TYPE.design,
  designPlanId: "",
  designPlanStartDate: "",
  designPlanDueDate: "",
  projectId: "",
  projectName: "",
};

export type PlanFilters = {
  name?: string;
  fullName?: string;
};

export type PlanSortField = "name" | "createdTime";

export const PLAN_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(PLAN.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdTime",
    label: translateKey(PLAN.labels.createdTime),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<PlanSortField>[];

export const PLAN_MAX_LENGTH = {
  name: 100,
  description: 500,
} as const;

export type PlanFormSavedData = PlanFormData;
