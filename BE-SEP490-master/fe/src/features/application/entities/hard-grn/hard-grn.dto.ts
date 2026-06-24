import { type SoftItemDto } from "@/entities/soft-item";
import { type ItemCategoryDto } from "@/entities/item";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import { type SoftGrnSummaryDto } from "../soft-grn";

export type HardGrnCreatedByDto = {
  userId: string;
  fullName: string;
};

export type HardGrnVendorDto = {
  vendorId: string;
  vendorName: string;
};

export type HardGrnSketchDto = {
  sketchId: string;
  sketchName: string;
};

export type HardGrnRecordDto = {
  recordId: string;
  recordTitle: string;
  itemCategory: ItemCategoryDto;
  sketch: HardGrnSketchDto;
  vendor: HardGrnVendorDto;
};

export type HardGrnSoftGrnDto = {
  softGrnId: string;
  softGrnTitle: string;
  record: HardGrnRecordDto;
};

export type HardGrnQcDto = {
  qcId: string;
  qcTitle: string;
  softGrn: HardGrnSoftGrnDto;
};

export type HardGrnItemDto = SoftItemDto;

type HardGrnBaseDto = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: HardGrnCreatedByDto;
  application: ApplicationDto;
  qc: HardGrnQcDto;
};

export type HardGrnSummaryDto = {
  hardGrnId: string;
  hardGrnTitle: string;
  hardGrnStatus: ApplicationDtoStatus;
};

export type HardGrnTableDto = HardGrnBaseDto;

export type HardGrnDetailDto = HardGrnBaseDto & {
  items: HardGrnItemDto[];
};

export type HardGrnTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type HardGrnDetailPerms = {
  canReview: boolean;
  canUpdate: boolean;
};

export type HardGrnTableDtoResponse = {
  hardGrnList: HardGrnTableDto[];
  perms: HardGrnTablePerms;
};

export type HardGrnDetailDtoResponse = {
  hardGrn: HardGrnDetailDto;
  currentStep: number;
  needReview: boolean;

  perms: HardGrnDetailPerms;
};

export type HardGrnCreateContextDtoResponse = {
  softGrnList: SoftGrnSummaryDto[];
};

export type HardGrnUpdateContextDtoResponse = {
  hardGrn: HardGrnDetailDto;
};

export type HardGrnCreateDto = {
  title: string;
  softGrnId: string;
};

export type HardGrnUpdateDto = {
  title: string;
};
