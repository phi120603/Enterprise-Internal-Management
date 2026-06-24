import { type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { type ApplicationUi, type ApplicationUiStatus } from "../application";

export type QcCreatedByUi = {
  id: string;
  fullName: string;
};

export type QcSoftGrnUi = {
  id: string;
  title: string;
  record: QcRecordUi;
};

export type QcVendorUi = {
  id: string;
  name: string;
};

export type QcReplacementOrderUi = {
  id: string;
  title: string;
};

export type QcHardGrnUi = {
  id: string;
  title: string;
};

export type QcSketchUi = {
  id: string;
  name: string;
};

export type QcRecordUi = {
  id: string;
  title: string;
  itemCategory: ItemCategoryUi;
  sketch: QcSketchUi;
  vendor: QcVendorUi;
};

export type QcItemUi = SoftItemUi;

type QcBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: QcCreatedByUi;
  softGrn: QcSoftGrnUi;
  replacementOrder: QcReplacementOrderUi;
  hardGrn: QcHardGrnUi;
  application: ApplicationUi;
};

export type QcBaseTableUi = QcBaseUi & {
  creatorName: string;
  status: ApplicationUiStatus;
  approvalStep?: number;
};

export type QcBaseDetailUi = QcBaseUi & {
  items: QcItemUi[];
};
