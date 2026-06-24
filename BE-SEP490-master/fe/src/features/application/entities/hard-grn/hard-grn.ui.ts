import { type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { type ApplicationUi, type ApplicationUiStatus } from "../application";

export type HardGrnCreatedByUi = {
  id: string;
  fullName: string;
};

export type HardGrnVendorUi = {
  id: string;
  name: string;
};

export type HardGrnSketchUi = {
  id: string;
  name: string;
};

export type HardGrnRecordUi = {
  id: string;
  title: string;
  itemCategory: ItemCategoryUi;
  sketch: HardGrnSketchUi;
  vendor: HardGrnVendorUi;
};

export type HardGrnSoftGrnUi = {
  id: string;
  title: string;
  record: HardGrnRecordUi;
};

export type HardGrnQcUi = {
  id: string;
  title: string;
  softGrn: HardGrnSoftGrnUi;
};

export type HardGrnItemUi = SoftItemUi;

type HardGrnBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: HardGrnCreatedByUi;
  qc: HardGrnQcUi;
  application: ApplicationUi;
};

export type HardGrnBaseTableUi = HardGrnBaseUi & {
  creatorName: string;
  status: ApplicationUiStatus;
  approvalStep?: number;
};

export type HardGrnBaseDetailUi = HardGrnBaseUi & {
  items: HardGrnItemUi[];
};
