import { type SoftItem } from "@/entities/soft-item";
import { type ItemCategory } from "@/entities/item";
import { type ApplicationDomain, type ApplicationStatus } from "../application";

export type QcCreatedByDomain = {
  id: string;
  fullName: string;
};

export type QcSoftGrnDomain = {
  id: string;
  title: string;
  record: QcRecordDomain;
};

export type QcVendorDomain = {
  id: string;
  name: string;
};

export type QcSketchDomain = {
  id: string;
  name: string;
};

export type QcReplacementOrderDomain = {
  id: string;
  title: string;
};

export type QcHardGrnDomain = {
  id: string;
  title: string;
};

export type QcRecordDomain = {
  id: string;
  title: string;
  itemCategory: ItemCategory;
  sketch: QcSketchDomain;
  vendor: QcVendorDomain;
};

export type QcItemDomain = SoftItem;

export type QcCreateContextSoftGrnDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type QcCreateContextDomain = {
  softGrns: QcCreateContextSoftGrnDomain[];
};

export type QcUpdateContextDomain = {
  qc: QcBaseDetailDomain;
};

type QcBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: QcCreatedByDomain;
  softGrn: QcSoftGrnDomain;
  replacementOrder: QcReplacementOrderDomain;
  hardGrn: QcHardGrnDomain;
  application: ApplicationDomain;
};

export type QcBaseTableDomain = QcBase;

export type QcBaseDetailDomain = QcBase & {
  items: QcItemDomain[];
};

export type QcTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type QcDetailPermsDomain = {
  canReview: boolean;
  canUpdate: boolean;
};

export type QcTableResponseDomain = {
  qcList: QcBaseTableDomain[];
  perms: QcTablePermsDomain;
};

export type QcDetailResponseDomain = {
  qc: QcBaseDetailDomain;
  currentStep: number;
  needReview: boolean;
  perms: QcDetailPermsDomain;
};
