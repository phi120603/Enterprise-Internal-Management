import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const ACC = LOCALE_KEYS.accounting;

export type UncFormData = {
  code: string;
  amount: number;
  processedDate: string;
};

export const DEFAULT_UNC_FORM: UncFormData = {
  code: "",
  amount: 0,
  processedDate: "",
};

export type UncFilters = {
  name?: string;
};

export type UncSortField = "code" | "amount" | "processedDate";

export const UNC_MAX_LENGTH = {
  code: 50,
} as const;

export type UncFormSavedData = UncFormData;

export const UNC_SORT_CONFIG = [
  {
    field: "code",
    label: translateKey(ACC.unc.labels.code),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "amount",
    label: translateKey(ACC.unc.labels.amount),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "processedDate",
    label: translateKey(ACC.unc.labels.processedDate),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<UncSortField>[];
