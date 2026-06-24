import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const HARD_GRN = LOCALE_KEYS.application.hardGrn;

export type HardGrnBaseFilters = {
  title?: string;
  creatorName?: string;
  createdAt?: DateRange;
  status?: ApplicationStatus;
  canReview?: boolean;
  approvalStep?: number;
};

export type HardGrnBaseSortField =
  | "title"
  | "creatorName"
  | "createdAt"
  | "status"
  | "approvalStep";

export const HARD_GRN_BASE_SORT_CONFIG = [
  {
    field: "title",
    label: translateKey(HARD_GRN.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "creatorName",
    label: translateKey(HARD_GRN.labels.createdBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: translateKey(HARD_GRN.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "status",
    label: translateKey(LOCALE_KEYS.application.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "approvalStep",
    label: translateKey(LOCALE_KEYS.application.labels.approvalStep),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<HardGrnBaseSortField>[];

// Form data for creating a replacement order
export type HardGrnFormData = {
  title: string;
  softGrnId: string;
};

export const DEFAULT_HARD_GRN_FORM: HardGrnFormData = {
  title: "",
  softGrnId: "",
};

export type HardGrnFormSavedData = {
  title: string;
  softGrnId: string;
};
