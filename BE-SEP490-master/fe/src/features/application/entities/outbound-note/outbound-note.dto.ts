import { type ItemCategoryDto, type ItemTableDto } from "@/entities/item";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import {
  type ItemOutboundCreateDto,
  type ItemOutboundDto,
  type ItemOutboundUpdateDto,
} from "@/entities/item-outbound";
import {
  type SketchDetailDto,
  type SketchDetailDtoResponse,
} from "@/entities/sketch";
import { type HardGrnDetailDto, type HardGrnSummaryDto } from "../hard-grn";
import type { QcDetailDto, QcSummaryDto } from "../qc";

export type OutboundNoteCreatedByDto = {
  userId: string;
  fullName: string;
};

export type OutboundNoteVendorDto = {
  vendorId: string;
  vendorName: string;
};

export type OutboundNoteSketchDto = {
  sketchId: string;
  sketchName: string;
};

export type OutboundNoteRecordDto = {
  recordId: string;
  recordTitle: string;
  itemCategory: ItemCategoryDto;
  sketch: OutboundNoteSketchDto;
  vendor: OutboundNoteVendorDto;
};

export type OutboundNoteSoftGrnDto = {
  softGrnId: string;
  softGrnTitle: string;
  record: OutboundNoteRecordDto;
};

export type OutboundNoteQcDto = {
  qcId: string;
  qcTitle: string;
  softGrn: OutboundNoteSoftGrnDto;
};

export type OutboundNoteHardGrnDto = {
  hardGrnId: string;
  hardGrnTitle: string;
  qc: OutboundNoteQcDto;
};

export type OutboundNoteItemDto = ItemOutboundDto;

type OutboundNoteBaseDto = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: OutboundNoteCreatedByDto;
  application: ApplicationDto;
  itemCategory: ItemCategoryDto;
  hardGrn?: OutboundNoteHardGrnDto;
  qc?: OutboundNoteQcDto;
  note: string;
};

export type OutboundNoteSummaryDto = {
  outboundNoteId: string;
  outboundNoteTitle: string;
  outboundNoteStatus: ApplicationDtoStatus;
  outboundNoteCategory: ItemCategoryDto;

  isRecordCreated: boolean;
};

export type OutboundNoteTableDto = OutboundNoteBaseDto;

export type OutboundNoteDetailDto = OutboundNoteBaseDto & {
  items: OutboundNoteItemDto[];
};

export type OutboundNoteTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type OutboundNoteDetailPerms = {
  canReview: boolean;
  canUpdate: boolean;
};

export type OutboundNoteTableDtoResponse = {
  outboundNoteList: OutboundNoteTableDto[];
  perms: OutboundNoteTablePerms;
};

export type OutboundNoteDetailDtoResponse = {
  outboundNote: OutboundNoteDetailDto;
  currentStep: number;
  needReview: boolean;

  sketch?: SketchDetailDtoResponse | null;

  perms: OutboundNoteDetailPerms;
};

export type OutboundNoteCreateContextDtoResponse = {
  hardGrnList: HardGrnSummaryDto[];
  qcList: QcSummaryDto[];

  productList: ItemTableDto[];
  sampleProductList: ItemTableDto[];
  materialList: ItemTableDto[];
  sampleMaterialList: ItemTableDto[];
};

export type OutboundNoteUpdateContextDtoResponse = {
  outboundNote: OutboundNoteDetailDto;
  hardGrn: HardGrnDetailDto | null;
  qc: QcDetailDto | null;
  sketch: SketchDetailDto | null;

  productList: ItemTableDto[];
  sampleProductList: ItemTableDto[];
  materialList: ItemTableDto[];
  sampleMaterialList: ItemTableDto[];
};

export type OutboundNoteCreateItemDto = ItemOutboundCreateDto;

export type OutboundNoteUpdateItemDto = ItemOutboundUpdateDto;

export type OutboundNoteCreateDto = {
  title: string;
  hardGrnId: string | null;
  qcId: string | null;
  note: string;
  itemCategory: ItemCategoryDto;
  items: OutboundNoteCreateItemDto[];
};

export type OutboundNoteUpdateDto = {
  title: string;
  note: string;
  items: OutboundNoteUpdateItemDto[];
};
