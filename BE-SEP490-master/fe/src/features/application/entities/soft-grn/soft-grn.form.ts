import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type ItemCategory } from "@/entities/item";
import {
  type SoftItemFabricCategorySketch,
  type SoftItemSketch,
} from "@/entities/soft-item";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

/**
 * SoftGrnItemFormData mirrors SoftGrnCreateItemDto / SoftGrnUpdateItemDto shape.
 * passedQuantity and failedQuantity are intentionally omitted for soft-GRN.
 * - itemId undefined -> NEW item (all fields editable)
 * - itemId defined -> EXISTING item (code, name, skuCode, warehouseId, itemCategory are read-only)
 */
export type SoftGrnItemFormData = {
  itemId?: string | null;
  code: string; // readonly if itemId exists
  name: string; // readonly if itemId exists
  skuCode: string; // readonly if itemId exists
  importedQuantity: number; // ALWAYS editable
  unitPrice: number; // ALWAYS editable
  warehouseId: string; // readonly if itemId exists
  itemCategory: ItemCategory; // readonly if itemId exists
  fabricCategorySketchId?: string;
  sketchId?: string;
  // Display-only full objects populated from RO detail (not sent to API)
  fabricCategorySketch?: SoftItemFabricCategorySketch;
  sketch?: SoftItemSketch;
};

export type SoftGrnFormData = {
  title: string;
  recordId?: string;
  replacementOrderId?: string;
  items: SoftGrnItemFormData[];
};

export const DEFAULT_SOFT_GRN_ITEM: SoftGrnItemFormData = {
  itemId: undefined,
  code: "",
  name: "",
  skuCode: "",
  importedQuantity: 0,
  unitPrice: 0,
  warehouseId: "",
  itemCategory: "material",
  fabricCategorySketchId: undefined,
  sketchId: undefined,
  fabricCategorySketch: undefined,
  sketch: undefined,
};

export const DEFAULT_SOFT_GRN_FORM: SoftGrnFormData = {
  title: "",
  recordId: undefined,
  replacementOrderId: undefined,
  items: [],
};

/**
 * Helper function to determine if a field should be read-only.
 * For existing items (itemId defined), common fields copied from the item are read-only.
 */
export function isSoftGrnItemFieldReadonly(
  itemId: string | null | undefined,
  fieldName: keyof SoftGrnItemFormData,
): boolean {
  if (!itemId) return false; // New item, nothing is readonly

  const readonlyFields: (keyof SoftGrnItemFormData)[] = [
    "code",
    "name",
    "skuCode",
    "warehouseId",
    "itemCategory",
  ];

  return readonlyFields.includes(fieldName);
}

export type SoftGrnFilters = {
  title?: string;
  recordTitle?: string;
  itemCategory?: ItemCategory;
  createdAt?: DateRange;
  creatorName?: string;
  status?: ApplicationStatus;
  canReview?: boolean;
  approvalStep?: number;
};

export type SoftGrnSortField =
  | "title"
  | "recordTitle"
  | "itemCategory"
  | "createdAt"
  | "creatorName"
  | "status"
  | "approvalStep";

const APP = LOCALE_KEYS.application;

export const SOFT_GRN_SORT_CONFIG = [
  {
    field: "title" as const,
    label: translateKey(APP.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "recordTitle" as const,
    label: translateKey(APP.softGrn.labels.record),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "itemCategory" as const,
    label: translateKey(APP.softGrn.labels.itemCategory),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "createdAt" as const,
    label: translateKey(APP.softGrn.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "creatorName" as const,
    label: translateKey(APP.softGrn.labels.createdBy),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "status" as const,
    label: translateKey(APP.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "approvalStep" as const,
    label: translateKey(APP.labels.approvalStep),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<SoftGrnSortField>[];

export const SOFT_GRN_MAX_LENGTH = {
  title: 200,
} as const;

export type SoftGrnFormSavedData = {
  title: string;
  recordId?: string;
  replacementOrderId?: string;
};
