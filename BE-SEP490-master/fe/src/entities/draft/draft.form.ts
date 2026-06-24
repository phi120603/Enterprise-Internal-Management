import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type DateRange } from "react-day-picker";
import { type DraftUiStatus } from "./draft.ui";

const RD = LOCALE_KEYS.rd;

export type DraftFormData = {
  collectionId: string;
  name: string;
  description: string;
};

export const DEFAULT_DRAFT_FORM: DraftFormData = {
  collectionId: "",
  name: "",
  description: "",
};

export type DraftFormSavedData = {
  collectionId: string;
  name: string;
  description: string;
};

export type DraftFilters = {
  name?: string;
  version?: number;
  status?: DraftUiStatus;
  createBy?: string;
  updateAt?: DateRange;
};

export type DraftSortField =
  | "name"
  | "version"
  | "status"
  | "createByName"
  | "updateAt";

export const DRAFT_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(RD.draft.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "version",
    label: translateKey(RD.draft.labels.version),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "status",
    label: translateKey(RD.draft.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "createByName",
    label: translateKey(RD.draft.labels.createBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "updateAt",
    label: translateKey(RD.draft.labels.updateAt),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<DraftSortField>[];

export const DRAFT_MAX_LENGTH = {
  name: 100,
  description: 1000,
} as const;
