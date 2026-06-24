import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type RecordType } from "./record.model";
import { type ItemCategory } from "@/entities/item";
import { DEFAULT_VENDOR_FORM, type VendorFormData } from "@/entities/vendor";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const APP = LOCALE_KEYS.application;

/** id=undefined → nothing selected; id=null → creating new; id=string → existing vendor */
export type RecordVendorFormData = VendorFormData & { id?: string | null };

export type RecordFormData = {
  type: RecordType;
  name: string;
  itemCategory: ItemCategory;
  outboundNoteId: string | null;
  vendor: RecordVendorFormData;
  technicalSketchId: string;
  paymentAmount: number;
};

export const DEFAULT_RECORD_VENDOR: RecordVendorFormData = {
  ...DEFAULT_VENDOR_FORM,
  id: undefined,
};

export const DEFAULT_RECORD_FORM: RecordFormData = {
  type: "" as RecordType,
  name: "",
  itemCategory: "" as ItemCategory,
  outboundNoteId: null,
  vendor: DEFAULT_RECORD_VENDOR,
  technicalSketchId: "",
  paymentAmount: 0,
};

export type RecordFilters = {
  title?: string;
  creatorName?: string;
  vendorName?: string;
  canReview?: boolean;
  approvalStep?: number;
  type?: RecordType;
  status?: ApplicationStatus;
  createdAt?: DateRange;
};

export type RecordSortField =
  | "title"
  | "creatorName"
  | "vendorName"
  | "type"
  | "status"
  | "applicationCreatedAt"
  | "approvalStep";

export const RECORD_SORT_CONFIG = [
  {
    field: "title",
    label: translateKey(APP.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "creatorName",
    label: translateKey(APP.record.labels.createdBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "vendorName",
    label: translateKey(APP.record.labels.vendor),
    optionType: SORT_OPTION_TYPES.text,
    stacked: true,
  },
  {
    field: "type",
    label: translateKey(APP.record.labels.type),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "status",
    label: translateKey(APP.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "applicationCreatedAt",
    label: translateKey(APP.record.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "approvalStep",
    label: translateKey(APP.labels.approvalStep),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<RecordSortField>[];

export const RECORD_MAX_LENGTH = {
  name: 100,
  itemName: 200,
  vendorName: 200,
} as const;

export type RecordFormSavedData = {
  type: RecordType;
  name: string;
  itemCategory: ItemCategory;
  technicalSketchId: string;
  paymentAmount: number;
};
