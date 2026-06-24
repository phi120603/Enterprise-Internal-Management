import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type DateRange } from "react-day-picker";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const PROJECT = LOCALE_KEYS.planning.project;

export type ProjectFormData = {
  name: string;
  description: string;
};

export const DEFAULT_PROJECT_FORM: ProjectFormData = {
  name: "",
  description: "",
};

export type ProjectFilters = {
  name?: string;
  createdTime?: DateRange;
  planCount?: number;
};

export type ProjectSortField = "name" | "createdTime" | "planCount";

export const PROJECT_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(PROJECT.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdTime",
    label: translateKey(PROJECT.labels.createdTime),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "planCount",
    label: translateKey(PROJECT.labels.planCount),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<ProjectSortField>[];

export const PROJECT_MAX_LENGTH = {
  name: 100,
  description: 500,
} as const;

export type ProjectFormSavedData = {
  name: string;
  description: string;
};
