import { type ChangeEvent } from "react";
import {
  type SoftGrnCreateContextWarehouseDomain,
  type SoftGrnItemFormData,
} from "@/features/application/entities/soft-grn";
import { type ItemTableDomain, type ItemCategory } from "@/entities/item";
import { type SoftItemFabricCategorySketch } from "@/entities/soft-item";
import { type FieldErrors, type FieldTouched } from "@/types";

export type SoftGrnItemChangeEvent = ChangeEvent<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>;

export type SoftGrnItemTableHandlers = {
  onItemSelect: (index: number, item: ItemTableDomain | null) => void;
  onEnterCreateMode: (index: number) => void;
  onReset: (index: number) => void;
  onFieldChange: (
    index: number,
    field: keyof SoftGrnItemFormData,
  ) => (e: SoftGrnItemChangeEvent) => void;
  onBlur: (index: number, field: keyof SoftGrnItemFormData) => () => void;
  onRemove: (index: number) => void;
};

export type SoftGrnItemTableFlags = {
  pending?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
};

export type SoftGrnItemTableProps = {
  items: SoftGrnItemFormData[];
  selectedExistingItemIds: string[];
  itemCategory: ItemCategory;
  sketchQualify?: string;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  itemErrors: FieldErrors<SoftGrnItemFormData>[];
  itemTouched: FieldTouched<SoftGrnItemFormData>[];
} & SoftGrnItemTableHandlers &
  SoftGrnItemTableFlags;

export type SoftGrnItemTableRowProps = {
  index: number;
  item: SoftGrnItemFormData;
  selectedExistingItemIds: string[];
  itemCategory: ItemCategory;
  sketchQualify?: string;
  sketchFabrics: SoftItemFabricCategorySketch[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  errors?: FieldErrors<SoftGrnItemFormData>;
  touched?: FieldTouched<SoftGrnItemFormData>;
} & SoftGrnItemTableHandlers &
  SoftGrnItemTableFlags;
