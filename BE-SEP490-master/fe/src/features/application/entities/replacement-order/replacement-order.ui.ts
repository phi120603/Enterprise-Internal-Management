import { type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { type ApplicationUi, type ApplicationUiStatus } from "../application";

export type ReplacementOrderCreatedByUi = {
  id: string;
  fullName: string;
};

export type ReplacementOrderVendorUi = {
  id: string;
  name: string;
};

export type ReplacementOrderSketchUi = {
  id: string;
  name: string;
};

export type ReplacementOrderRecordUi = {
  id: string;
  title: string;
  itemCategory: ItemCategoryUi;
  sketch: ReplacementOrderSketchUi;
  vendor: ReplacementOrderVendorUi;
};

export type ReplacementOrderSoftGrnUi = {
  id: string;
  title: string;
  record: ReplacementOrderRecordUi;
};

export type ReplacementOrderQcUi = {
  id: string;
  title: string;
  softGrn: ReplacementOrderSoftGrnUi;
};

export type ReplacementOrderItemUi = SoftItemUi;

type ReplacementOrderBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: ReplacementOrderCreatedByUi;
  qc: ReplacementOrderQcUi;
  application: ApplicationUi;
};

export type ReplacementOrderBaseTableUi = ReplacementOrderBaseUi & {
  creatorName: string;
  status: ApplicationUiStatus;
  approvalStep?: number;
};

export type ReplacementOrderBaseDetailUi = ReplacementOrderBaseUi & {
  items: ReplacementOrderItemUi[];
};
