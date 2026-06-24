import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const QC = LOCALE_KEYS.application.replacementOrder;

export type ReplacementOrderBaseFilters = {
  title?: string;
  creatorName?: string;
  createdAt?: DateRange;
  status?: ApplicationStatus;
  canReview?: boolean;
  approvalStep?: number;
};

export type ReplacementOrderBaseSortField =
  | "title"
  | "creatorName"
  | "createdAt"
  | "status"
  | "approvalStep";

export const QC_BASE_SORT_CONFIG = [
  {
    field: "title",
    label: translateKey(QC.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "creatorName",
    label: translateKey(QC.labels.createdBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: translateKey(QC.labels.createdAt),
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
] satisfies SortConfig<ReplacementOrderBaseSortField>[];

// Form data for creating a replacement order
export type ReplacementOrderFormData = {
  title: string;
  softGrnId: string;
};

export const DEFAULT_QC_FORM: ReplacementOrderFormData = {
  title: "",
  softGrnId: "",
};

export type ReplacementOrderFormSavedData = {
  title: string;
  softGrnId: string;
};
