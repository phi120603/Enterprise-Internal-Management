import { type ItemOutbound } from "@/entities/item-outbound";
import { type ItemCategory, type ItemTableDomain } from "@/entities/item";
import {
  type SketchDetailDomain,
  type SketchDetailPermsDomain,
} from "@/entities/sketch";
import { type ApplicationDomain, type ApplicationStatus } from "../application";
import { type HardGrnBaseDetailDomain } from "../hard-grn";
import { type QcBaseDetailDomain } from "../qc";

export type OutboundNoteCreatedByDomain = {
  id: string;
  fullName: string;
};

export type OutboundNoteVendorDomain = {
  id: string;
  name: string;
};

export type OutboundNoteSketchDomain = {
  id: string;
  name: string;
};

export type OutboundNoteRecordDomain = {
  id: string;
  title: string;
  itemCategory: ItemCategory;
  sketch: OutboundNoteSketchDomain;
  vendor: OutboundNoteVendorDomain;
};

export type OutboundNoteSoftGrnDomain = {
  id: string;
  title: string;
  record: OutboundNoteRecordDomain;
};

export type OutboundNoteQcDomain = {
  id: string;
  title: string;
  softGrn: OutboundNoteSoftGrnDomain;
};

export type OutboundNoteHardGrnDomain = {
  id: string;
  title: string;
  qc: OutboundNoteQcDomain;
};

export type OutboundNoteItemDomain = ItemOutbound;

export type OutboundNoteCreateContextHardGrnDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
};

export type OutboundNoteCreateContextQcDomain = {
  id: string;
  title: string;
  status: ApplicationStatus;
};

export type OutboundNoteCreateContextDomain = {
  hardGrns: OutboundNoteCreateContextHardGrnDomain[];
  qcs: OutboundNoteCreateContextQcDomain[];
  products: ItemTableDomain[];
  sampleProducts: ItemTableDomain[];
  materials: ItemTableDomain[];
  sampleMaterials: ItemTableDomain[];
};

export type OutboundNoteUpdateContextDomain = {
  outboundNote: OutboundNoteBaseDetailDomain;
  hardGrn: HardGrnBaseDetailDomain | null;
  qc: QcBaseDetailDomain | null;
  sketch: SketchDetailDomain | null;
  products: ItemTableDomain[];
  sampleProducts: ItemTableDomain[];
  materials: ItemTableDomain[];
  sampleMaterials: ItemTableDomain[];
};

type OutboundNoteBase = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: OutboundNoteCreatedByDomain;
  hardGrn?: OutboundNoteHardGrnDomain;
  qc?: OutboundNoteQcDomain;
  note: string;
  itemCategory: ItemCategory;
  application: ApplicationDomain;
};

export type OutboundNoteBaseTableDomain = OutboundNoteBase;

export type OutboundNoteBaseDetailDomain = OutboundNoteBase & {
  items: OutboundNoteItemDomain[];
};

export type OutboundNoteTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type OutboundNoteDetailPermsDomain = {
  canReview: boolean;
  canUpdate: boolean;
};

export type OutboundNoteTableResponseDomain = {
  outboundNoteList: OutboundNoteBaseTableDomain[];
  perms: OutboundNoteTablePermsDomain;
};

export type OutboundNoteDetailResponseDomain = {
  outboundNote: OutboundNoteBaseDetailDomain;
  currentStep: number;
  needReview: boolean;
  sketch: SketchDetailDomain | null;
  sketchPerms: SketchDetailPermsDomain | null;
  perms: OutboundNoteDetailPermsDomain;
};
