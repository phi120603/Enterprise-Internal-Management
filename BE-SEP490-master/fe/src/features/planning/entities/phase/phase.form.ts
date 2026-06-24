import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const PHASE = LOCALE_KEYS.planning.phase;

export type PhaseFormData = {
  planId: string;
  planName: string;
  planStartDate: string;
  planDueDate: string;
  name: string;
  startDate: string;
  dueDate: string;
};

export const DEFAULT_PHASE_FORM: PhaseFormData = {
  planId: "",
  planName: "",
  planStartDate: "",
  planDueDate: "",
  name: "",
  startDate: "",
  dueDate: "",
};

export type PhaseFilters = {
  name?: string;
};

export type PhaseSortField = "name";

export const PHASE_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(PHASE.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<PhaseSortField>[];

export const PHASE_MAX_LENGTH = {
  name: 100,
} as const;
