import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type FabricCategorySketchRow } from "./sketch.row";
import { type DateRange } from "react-day-picker";
import { type SketchUiStatus } from "./sketch.ui";

const RD = LOCALE_KEYS.rd;

export type SketchFormData = {
  name: string;
  type: string;
  qualify: string;
  note: string;
  draftId: string;
  fabrics: FabricCategorySketchRow[];
};

export type SketchFormSavedData = {
  name: string;
  type: string;
  qualify: string;
  note: string;
  draftId: string;
  fabrics: FabricCategorySketchRow[];
};

export const DEFAULT_SKETCH_FORM: SketchFormData = {
  name: "",
  type: "",
  qualify: "",
  note: "",
  draftId: "",
  fabrics: [],
};

export type SketchFilters = {
  name?: string;
  type?: string;
  status?: SketchUiStatus;
  versionNo?: number;
  createBy?: string;
  updateAt?: DateRange;
};

export type SketchSortField =
  | "name"
  | "type"
  | "status"
  | "versionNo"
  | "createByName"
  | "updateAt";

export const SKETCH_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(RD.sketch.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "type",
    label: translateKey(RD.sketch.labels.type),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "status",
    label: translateKey(RD.sketch.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "versionNo",
    label: translateKey(RD.sketch.labels.versionNo),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "createByName",
    label: translateKey(RD.sketch.labels.createBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "updateAt",
    label: translateKey(RD.sketch.labels.updatedAt),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<SketchSortField>[];

export const SKETCH_MAX_LENGTH = {
  name: 100,
  qualify: 1000,
  note: 1000,
} as const;

export type FabricCategorySketchViewFilters = {
  name?: string;
  code?: string;
};

export type FabricCategorySketchViewSortField = "name" | "code" | "material";

export const FABRIC_CATEGORY_SKETCH_VIEW_SORT_CONFIG = [
  {
    field: "name" as FabricCategorySketchViewSortField,
    label: translateKey(LOCALE_KEYS.tag.fabric.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "code" as FabricCategorySketchViewSortField,
    label: translateKey(LOCALE_KEYS.tag.fabric.labels.code),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "material" as FabricCategorySketchViewSortField,
    label: translateKey(LOCALE_KEYS.tag.fabric.labels.material),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<FabricCategorySketchViewSortField>[];
