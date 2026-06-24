import {
  type SoftItemCreateDto,
  type SoftItemDto,
  type SoftItemUpdateDto,
} from "@/entities/soft-item";
import { type ItemCategoryDto } from "@/entities/item";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import { type SoftGrnSummaryDto } from "../soft-grn";

export type QcCreatedByDto = {
  id: string;
  fullName: string;
};

export type QcVendorDto = {
  vendorId: string;
  vendorName: string;
};

export type QcSketchDto = {
  sketchId: string;
  sketchName: string;
};

export type QcRecordDto = {
  recordId: string;
  recordTitle: string;
  itemCategory: ItemCategoryDto;
  sketch: QcSketchDto;
  vendor: QcVendorDto;
};

export type QcSoftGrnDto = {
  softGrnId: string;
  softGrnTitle: string;
  record: QcRecordDto;
};

export type QcReplacementOrderDto = {
  replacementOrderId: string;
  replacementOrderTitle: string;
};

export type QcHardGrnDto = {
  hardGrnId: string;
  hardGrnTitle: string;
};

export type QcItemDto = SoftItemDto;

type QcBaseDto = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: QcCreatedByDto;
  application: ApplicationDto;
  softGrn: QcSoftGrnDto;
  replacementOrder: QcReplacementOrderDto;
  hardGrn: QcHardGrnDto;
};

export type QcSummaryDto = {
  qcId: string;
  qcTitle: string;
  qcStatus: ApplicationDtoStatus;
};

export type QcTableDto = QcBaseDto;

export type QcDetailDto = QcBaseDto & {
  items: QcItemDto[];
};

export type QcTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type QcDetailPerms = {
  canReview: boolean;
  canUpdate: boolean;
};

export type QcTableDtoResponse = {
  qcList: QcTableDto[];
  perms: QcTablePerms;
};

export type QcDetailDtoResponse = {
  qc: QcDetailDto;
  currentStep: number;
  needReview: boolean;

  perms: QcDetailPerms;
};

export type QcCreateContextDtoResponse = {
  softGrnList: SoftGrnSummaryDto[];
};

export type QcUpdateContextDtoResponse = {
  qc: QcDetailDto;
};

export type QcCreateItemDto = SoftItemCreateDto;

export type QcUpdateItemDto = SoftItemUpdateDto;

export type QcCreateDto = {
  title: string;
  softGrnId: string;
  items: QcCreateItemDto[];
};

export type QcUpdateDto = {
  title: string;
  items: QcUpdateItemDto[];
};
