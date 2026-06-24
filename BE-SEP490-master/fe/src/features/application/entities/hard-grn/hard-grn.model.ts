import { type SoftItem } from "@/entities/soft-item";
import { type ItemCategory } from "@/entities/item";
import { type ApplicationDomain, type ApplicationStatus } from "../application";

export type HardGrnCreatedByDomain = {
  id: string;
  fullName: string;
};

export type HardGrnVendorDomain = {
  id: string;
  name: string;
};

export type HardGrnSketchDomain = {
  id: string;
  name: string;
};

export type HardGrnRecordDomain = {
  id: string;
  title: string;
  itemCategory: ItemCategory;
  sketch: HardGrnSketchDomain;
  vendor: HardGrnVendorDomain;
};

export type HardGrnSoftGrnDomain = {
  id: string;
  title: string;
  record: HardGrnRecordDomain;
};

export type HardGrnQcDomain = {
  id: string;
  title: string;
  softGrn: HardGrnSoftGrnDomain;
};

export type HardGrnItemDomain = SoftItem;

export type HardGrnCreateContextSoftGrnDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type HardGrnCreateContextDomain = {
  softGrns: HardGrnCreateContextSoftGrnDomain[];
};

export type HardGrnUpdateContextDomain = {
  hardGrn: HardGrnBaseDetailDomain;
};

type HardGrnBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: HardGrnCreatedByDomain;
  qc: HardGrnQcDomain;
  application: ApplicationDomain;
};

export type HardGrnBaseTableDomain = HardGrnBase;

export type HardGrnBaseDetailDomain = HardGrnBase & {
  items: HardGrnItemDomain[];
};

export type HardGrnTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type HardGrnDetailPermsDomain = {
  canReview: boolean;
  canUpdate: boolean;
};

export type HardGrnTableResponseDomain = {
  hardGrnList: HardGrnBaseTableDomain[];
  perms: HardGrnTablePermsDomain;
};

export type HardGrnDetailResponseDomain = {
  hardGrn: HardGrnBaseDetailDomain;
  currentStep: number;
  needReview: boolean;
  perms: HardGrnDetailPermsDomain;
};
