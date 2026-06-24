import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type SoftItem } from "@/entities/soft-item";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const QC = LOCALE_KEYS.application.qc;

export type QcBaseFilters = {
  title?: string;
  creatorName?: string;
  createdAt?: DateRange;
  status?: ApplicationStatus;
  canReview?: boolean;
  approvalStep?: number;
};

export type QcBaseSortField =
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
] satisfies SortConfig<QcBaseSortField>[];

// Form data for creating a QC
export type QcItemFormData = {
  itemId?: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  warehouseId: string;
  itemCategory: SoftItem["itemCategory"];
  fabricCategorySketchId?: string;
  sketchId?: string;
  qualify?: string;
  note?: string;
};

export type QcFormData = {
  title: string;
  softGrnId: string;
  items: QcItemFormData[];
};

export const DEFAULT_QC_FORM: QcFormData = {
  title: "",
  softGrnId: "",
  items: [],
};

export type QcFormSavedData = {
  title: string;
  softGrnId: string;
};
