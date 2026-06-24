import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const TAG = LOCALE_KEYS.tag;

export type FabricFormData = {
  name: string;
  code: string;
  material: string;
  note: string;
};

export const DEFAULT_FABRIC_FORM: FabricFormData = {
  name: "",
  code: "",
  material: "",
  note: "",
};

export type FabricCategorySketchCreateFormData = {
  fabricCategoryId: string;
  quantity: number;
  unit: string;
  note: string;
};

export type FabricFilters = {
  name?: string;
  code?: string;
  material?: string;
};

export type FabricSortField = "name" | "code" | "material";

export const FABRIC_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(TAG.fabric.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "code",
    label: translateKey(TAG.fabric.labels.code),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "material",
    label: translateKey(TAG.fabric.labels.material),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<FabricSortField>[];

export const FABRIC_MAX_LENGTH = {
  name: 100,
  code: 50,
  material: 100,
  note: 500,
} as const;

export type FabricFormSavedData = FabricFormData;

export type FabricDetailSketchFilters = {
  name?: string;
  unit?: string;
  quantity?: number;
  note?: string;
};

export type FabricDetailSketchSortField = "name" | "unit" | "quantity" | "note";

export const FABRIC_DETAIL_SKETCH_SORT_CONFIG = [
  {
    field: "name" as FabricDetailSketchSortField,
    label: translateKey(TAG.fabric.labels.sketchName),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "unit" as FabricDetailSketchSortField,
    label: translateKey(TAG.fabric.labels.sketchUnit),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "quantity" as FabricDetailSketchSortField,
    label: translateKey(TAG.fabric.labels.sketchQuantity),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "note" as FabricDetailSketchSortField,
    label: translateKey(TAG.fabric.labels.sketchNote),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<FabricDetailSketchSortField>[];
