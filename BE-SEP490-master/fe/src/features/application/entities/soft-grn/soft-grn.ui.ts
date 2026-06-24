import { type ItemCategoryUi } from "@/entities/item";
import { type SoftItemUi } from "@/entities/soft-item";
import {
  type ApplicationDomain,
  type ApplicationUi,
  type ApplicationUiStatus,
} from "../application";

export type SoftGrnCreatedByUi = {
  id: string;
  fullName: string;
};

export type SoftGrnVendorUi = {
  id: string;
  name: string;
};

export type SoftGrnSketchUi = {
  id: string;
  name: string;
};

export type SoftGrnRecordUi = {
  id: string;
  title: string;
  itemCategory: ItemCategoryUi;
  sketch: SoftGrnSketchUi;
  vendor: SoftGrnVendorUi;
};

export type SoftGrnReplacementOrderUi = {
  id: string;
  title: string;
};

export type SoftGrnItemUi = SoftItemUi;

type SoftGrnBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: SoftGrnCreatedByUi;
  record: SoftGrnRecordUi;
  replacementOrder: SoftGrnReplacementOrderUi | null;
};

export type SoftGrnTableUi = SoftGrnBaseUi & {
  recordTitle: string;
  itemCategory: ItemCategoryUi;
  creatorName: string;
  status: ApplicationUiStatus;
  approvalStep?: number;
  application: ApplicationDomain;
};

export type SoftGrnDetailUi = SoftGrnBaseUi & {
  application: ApplicationUi;
  items: SoftGrnItemUi[];
};
