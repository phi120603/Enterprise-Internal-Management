import { type ApplicationDomain } from "../application";
import { type VendorTableDomain } from "@/entities/vendor";
import { type VendorType } from "@/entities/vendor";
import {
  type SketchDetailResponseDomain,
  type SketchStatus,
} from "@/entities/sketch";
import { type ItemCategory } from "@/entities/item";

export const RECORD_TYPE = {
  contract: "contract",
  qttu: "qttu",
} as const;

export type RecordType = (typeof RECORD_TYPE)[keyof typeof RECORD_TYPE];

export type RecordCreatedByDomain = {
  userId: string;
  name: string;
};

export type RecordSketchDomain = {
  id: string;
  name: string;
  status: SketchStatus;
  type: string;
};

export type RecordCreateContextSketchDomain = RecordSketchDomain;

export type RecordCreateContextVendorDomain = {
  id: string;
  name: string;
  type: VendorType;
};

export type RecordCreateContextOutboundNoteDomain = {
  id: string;
  title: string;
  isRecordCreated: boolean;
};

export type RecordCreateContextDomain = {
  sketches: RecordCreateContextSketchDomain[];
  subcontractorVendors: RecordCreateContextVendorDomain[];
  supplierVendors: RecordCreateContextVendorDomain[];
  materialOutboundNotes: RecordCreateContextOutboundNoteDomain[];
  testMaterialOutboundNotes: RecordCreateContextOutboundNoteDomain[];
  canCreateForRawMaterial: boolean;
  canCreateForFinishedProduct: boolean;
};

type RecordBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: RecordCreatedByDomain;
  type: RecordType;
  itemCategory: ItemCategory;
  vendor: VendorTableDomain;
  technicalSketch: RecordSketchDomain;
  application: ApplicationDomain;
};

export type RecordTableDomain = RecordBase & {
  isSoftGrnCreated: boolean;
};

export type RecordDetailDomain = RecordBase & {
  paymentAmount: number;
  imageUrl?: string;
};

export type RecordTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type RecordTableResponseDomain = {
  recordList: RecordTableDomain[];
  perms: RecordTablePermsDomain;
};

export type RecordDetailPermsDomain = {
  canReview: boolean;
};

export type RecordDetailResponseDomain = {
  record: RecordDetailDomain;
  currentStep: number;
  needReview: boolean;
  sketch: SketchDetailResponseDomain;
  perms: RecordDetailPermsDomain;
};
