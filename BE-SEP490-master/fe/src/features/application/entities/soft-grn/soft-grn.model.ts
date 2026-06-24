import { type ItemCategory, type ItemTableDomain } from "@/entities/item";
import { type SoftItem } from "@/entities/soft-item/soft-item.model";
import { type WarehouseType } from "@/entities/warehouse";
import { type RecordDetailDomain } from "../record";
import { type ReplacementOrderBaseDetailDomain } from "../replacement-order";
import { type SketchDetailResponseDomain } from "@/entities/sketch";
import { type ApplicationDomain, type ApplicationStatus } from "../application";

export type SoftGrnCreatedByDomain = {
  id: string;
  fullName: string;
};

export type SoftGrnVendorDomain = {
  id: string;
  name: string;
};

export type SoftGrnSketchDomain = {
  id: string;
  name: string;
};

export type SoftGrnReplacementOrderDomain = {
  id: string;
  title: string;
};

export type SoftGrnRecordDomain = {
  id: string;
  title: string;
  itemCategory: ItemCategory;
  sketch: SoftGrnSketchDomain;
  vendor: SoftGrnVendorDomain;
};

export type SoftGrnItemDomain = SoftItem;

export type SoftGrnCreateContextRecordDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
  isSoftGrnCreated: boolean;
};

export type SoftGrnCreateContextReplacementOrderDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
  isSoftGrnCreated: boolean;
};

export type SoftGrnCreateContextWarehouseDomain = {
  id: string;
  name: string;
  warehouseType: WarehouseType;
};

export type SoftGrnCreateContextDomain = {
  records: SoftGrnCreateContextRecordDomain[];
  replacementOrders: SoftGrnCreateContextReplacementOrderDomain[];
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
};

export type SoftGrnUpdateContextDomain = {
  softGrn: SoftGrnDetailDomain;
  record: RecordDetailDomain | null;
  replacementOrder: ReplacementOrderBaseDetailDomain | null;
  sketch: SketchDetailResponseDomain | null;
  materialWarehouses: SoftGrnCreateContextWarehouseDomain[];
  productWarehouses: SoftGrnCreateContextWarehouseDomain[];
  materials: ItemTableDomain[];
  products: ItemTableDomain[];
  isMadeFromRecord: boolean;
  isMadeFromReplacementOrder: boolean;
};

type SoftGrnBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: SoftGrnCreatedByDomain;
  record: SoftGrnRecordDomain;
  replacementOrder: SoftGrnReplacementOrderDomain | null;
  application: ApplicationDomain;
};

export type SoftGrnTableDomain = SoftGrnBase & {
  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type SoftGrnDetailDomain = SoftGrnBase & {
  items: SoftGrnItemDomain[];
};

export type SoftGrnTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type SoftGrnDetailPermsDomain = {
  canReview: boolean;
  canUpdate: boolean;
};

export type SoftGrnTableResponseDomain = {
  softGrnList: SoftGrnTableDomain[];
  perms: SoftGrnTablePermsDomain;
};

export type SoftGrnDetailResponseDomain = {
  softGrn: SoftGrnDetailDomain;
  sketch: SketchDetailResponseDomain | null;
  currentStep: number;
  needReview: boolean;
  perms: SoftGrnDetailPermsDomain;
};
