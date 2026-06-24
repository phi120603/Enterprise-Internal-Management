import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type DateRange } from "react-day-picker";

const RD = LOCALE_KEYS.rd;

export type CollectionFormData = {
  planId: string;
  name: string;
  code: string;
};

export const DEFAULT_COLLECTION_FORM: CollectionFormData = {
  planId: "",
  name: "",
  code: "",
};

export type CollectionFilters = {
  name?: string;
  code?: string;
  createBy?: string;
  updateAt?: DateRange;
};

export type CollectionSortField = "name" | "code" | "createByName" | "updateAt";

export const COLLECTION_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(RD.collection.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "code",
    label: translateKey(RD.collection.labels.code),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createByName",
    label: translateKey(RD.collection.labels.createBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "updateAt",
    label: translateKey(RD.collection.labels.updateAt),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<CollectionSortField>[];

export const COLLECTION_MAX_LENGTH = {
  name: 100,
  code: 50,
} as const;

export type CollectionFormSavedData = CollectionFormData;
