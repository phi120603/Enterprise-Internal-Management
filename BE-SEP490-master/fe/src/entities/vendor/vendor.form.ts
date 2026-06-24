import {
  VENDOR_STATUS,
  type VendorStatus,
  VENDOR_TYPE,
  type VendorType,
} from "./vendor.model";
import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type DateRange } from "react-day-picker";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { PHONE_MAX_LENGTH } from "@/data/constants/auth/validation";

const BOD = LOCALE_KEYS.bod;

export type VendorFormData = {
  name: string;
  address: string;
  description: string;
  phone: string;
  status: VendorStatus;
  type: VendorType;
};

export const DEFAULT_VENDOR_FORM: VendorFormData = {
  name: "",
  address: "",
  description: "",
  phone: "",
  status: VENDOR_STATUS.active,
  type: VENDOR_TYPE.supplier,
};

export type VendorFilters = {
  name?: string;
  type?: VendorType;
  status?: VendorStatus;
  createdAt?: DateRange;
};

export type VendorSortField = "name" | "createdAt" | "status" | "type";

export const VENDOR_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(BOD.vendor.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "type",
    label: translateKey(BOD.vendor.labels.type),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "status",
    label: translateKey(BOD.vendor.labels.status),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: translateKey(BOD.vendor.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<VendorSortField>[];

export const VENDOR_MAX_LENGTH = {
  name: 200,
  address: 500,
  description: 1000,
  phone: PHONE_MAX_LENGTH,
} as const;

export type VendorFormSavedData = VendorFormData;
