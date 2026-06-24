import { type SoftItem } from "@/entities/soft-item";
import { type ItemCategory } from "@/entities/item";
import { type ApplicationDomain, type ApplicationStatus } from "../application";

export type ReplacementOrderCreatedByDomain = {
  id: string;
  fullName: string;
};

export type ReplacementOrderVendorDomain = {
  id: string;
  name: string;
};

export type ReplacementOrderSketchDomain = {
  id: string;
  name: string;
};

export type ReplacementOrderRecordDomain = {
  id: string;
  title: string;
  itemCategory: ItemCategory;
  sketch: ReplacementOrderSketchDomain;
  vendor: ReplacementOrderVendorDomain;
};

export type ReplacementOrderSoftGrnDomain = {
  id: string;
  title: string;
  record: ReplacementOrderRecordDomain;
};

export type ReplacementOrderQcDomain = {
  id: string;
  title: string;
  softGrn: ReplacementOrderSoftGrnDomain;
};

export type ReplacementOrderItemDomain = SoftItem;

export type ReplacementOrderCreateContextSoftGrnDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type ReplacementOrderCreateContextDomain = {
  softGrns: ReplacementOrderCreateContextSoftGrnDomain[];
};

export type ReplacementOrderUpdateContextDomain = {
  replacementOrder: ReplacementOrderBaseDetailDomain;
};

type ReplacementOrderBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: ReplacementOrderCreatedByDomain;
  qc: ReplacementOrderQcDomain;
  application: ApplicationDomain;
};

export type ReplacementOrderBaseTableDomain = ReplacementOrderBase;

export type ReplacementOrderBaseDetailDomain = ReplacementOrderBase & {
  items: ReplacementOrderItemDomain[];
};

export type ReplacementOrderTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type ReplacementOrderDetailPermsDomain = {
  canReview: boolean;
  canUpdate: boolean;
};

export type ReplacementOrderTableResponseDomain = {
  replacementOrderList: ReplacementOrderBaseTableDomain[];
  perms: ReplacementOrderTablePermsDomain;
};

export type ReplacementOrderDetailResponseDomain = {
  replacementOrder: ReplacementOrderBaseDetailDomain;
  currentStep: number;
  needReview: boolean;
  perms: ReplacementOrderDetailPermsDomain;
};
