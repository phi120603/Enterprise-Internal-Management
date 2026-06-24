import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type ItemCategoryDto, type ItemCategory } from "@/entities/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const OBN = LOCALE_KEYS.application.outboundNote;

export type OutboundNoteBaseFilters = {
  title?: string;
  itemCategory?: ItemCategory;
  creatorName?: string;
  createdAt?: DateRange;
  status?: ApplicationStatus;
  canReview?: boolean;
  approvalStep?: number;
};

export type OutboundNoteBaseSortField =
  | "title"
  | "itemCategory"
  | "creatorName"
  | "createdAt"
  | "status"
  | "approvalStep";

export const OUTBOUND_NOTE_BASE_SORT_CONFIG = [
  {
    field: "title",
    label: translateKey(OBN.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "itemCategory",
    label: translateKey(OBN.labels.itemCategory),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "creatorName",
    label: translateKey(OBN.labels.createdBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: translateKey(OBN.labels.createdAt),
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
] satisfies SortConfig<OutboundNoteBaseSortField>[];

export type OutboundNoteItemRowFormData = {
  itemId: string;
  exportedQuantity: number;
};

export type OutboundNoteFormData = {
  title: string;
  hardGrnId: string;
  qcId: string;
  note: string;
  itemCategory: ItemCategoryDto | "";
  items: OutboundNoteItemRowFormData[];
};

export const DEFAULT_OUTBOUND_NOTE_FORM: OutboundNoteFormData = {
  title: "",
  hardGrnId: "",
  qcId: "",
  note: "",
  itemCategory: "",
  items: [],
};

export type OutboundNoteFormSavedData = {
  title: string;
  hardGrnId: string;
  qcId: string;
  note: string;
  itemCategory: ItemCategoryDto | "";
  items: OutboundNoteItemRowFormData[];
};
