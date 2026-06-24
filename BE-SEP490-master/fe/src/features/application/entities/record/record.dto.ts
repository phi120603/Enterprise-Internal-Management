import {
  type VendorCreateDto,
  type VendorDtoType,
  type VendorTableDto,
} from "@/entities/vendor";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import {
  type SketchDetailDtoResponse,
  type SketchDtoStatus,
} from "@/entities/sketch";
import { type OutboundNoteSummaryDto } from "../outbound-note";
import { type ItemCategoryDto } from "@/entities/item";

export type RecordDtoType = "CONTRACT" | "QTTU";

export type RecordCreatedByDto = {
  userId: string;
  name: string;
};

export type RecordSketchDto = {
  sketchId: string;
  sketchName: string;
  sketchStatus: SketchDtoStatus;
  type: string;
};

export type RecordVendorDto = {
  vendorId: string;
  vendorType: VendorDtoType;
  vendorName: string;
};

type RecordBaseDto = {
  id: string;
  name: string;
  createdAt: string;
  createdBy: RecordCreatedByDto;
  type: RecordDtoType;
  itemCategory: ItemCategoryDto;
  technicalSketch: RecordSketchDto;
  application: ApplicationDto;
  vendor: VendorTableDto;
};

export type RecordSummaryDto = {
  recordId: string;
  recordTitle: string;
  recordStatus: ApplicationDtoStatus;

  isSoftGrnCreated: boolean;
};

export type RecordTableDto = RecordBaseDto & {
  softGrnCreated: boolean;
};

export type RecordDetailDto = RecordBaseDto & {
  paymentAmount: number;
  imageUrl?: string;
};

export type RecordTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type RecordDetailPerms = {
  canReview: boolean;
};

export type RecordTableDtoResponse = {
  recordList: RecordTableDto[];
  perms: RecordTablePerms;
};

export type RecordDetailDtoResponse = {
  record: RecordDetailDto;
  currentStep: number;
  needReview: boolean;

  sketch: SketchDetailDtoResponse;

  perms: RecordDetailPerms;
};

export type RecordCreateContextDtoResponse = {
  sketchList: RecordSketchDto[];

  materialOutboundNoteList: OutboundNoteSummaryDto[];
  testMaterialOutboundNoteList: OutboundNoteSummaryDto[];

  subcontractorVendorList: RecordVendorDto[];
  supplierVendorList: RecordVendorDto[];

  canCreateForRawMaterial: boolean;
  canCreateForFinishedProduct: boolean;
};

/** Vendor embedded in record create/update requests: VendorCreateDto fields + optional id */
export type RecordVendorCreateDto = VendorCreateDto & { id?: string | null };

export type RecordCreateDto = {
  type: RecordDtoType;
  name: string;
  itemCategory: ItemCategoryDto;
  vendor: RecordVendorCreateDto;
  technicalSketchId: string;
  outboundNoteId: string | null;
  paymentAmount: number;
};

export type RecordExportDto = RecordBaseDto & {
  createdAt: string;
};
