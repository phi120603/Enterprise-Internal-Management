import { type SoftItemDto } from "@/entities/soft-item";
import { type ItemCategoryDto } from "@/entities/item";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import { type SoftGrnSummaryDto } from "../soft-grn";

export type ReplacementOrderCreatedByDto = {
  userId: string;
  fullName: string;
};

export type ReplacementOrderVendorDto = {
  vendorId: string;
  vendorName: string;
};

export type ReplacementOrderSketchDto = {
  sketchId: string;
  sketchName: string;
};

export type ReplacementOrderRecordDto = {
  recordId: string;
  recordTitle: string;
  itemCategory: ItemCategoryDto;
  sketch: ReplacementOrderSketchDto;
  vendor: ReplacementOrderVendorDto;
};

export type ReplacementOrderSoftGrnDto = {
  softGrnId: string;
  softGrnTitle: string;
  record: ReplacementOrderRecordDto;
};

export type ReplacementOrderQcDto = {
  qcId: string;
  qcTitle: string;
  softGrn: ReplacementOrderSoftGrnDto;
};

export type ReplacementOrderItemDto = SoftItemDto;

type ReplacementOrderBaseDto = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: ReplacementOrderCreatedByDto;
  application: ApplicationDto;
  qc: ReplacementOrderQcDto;
};

export type ReplacementOrderSummaryDto = {
  replacementOrderId: string;
  replacementOrderTitle: string;
  replacementOrderStatus: ApplicationDtoStatus;

  isSoftGrnCreated: boolean;
};

export type ReplacementOrderTableDto = ReplacementOrderBaseDto;

export type ReplacementOrderDetailDto = ReplacementOrderBaseDto & {
  items: ReplacementOrderItemDto[];
};

export type ReplacementOrderTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type ReplacementOrderDetailPerms = {
  canReview: boolean;
  canUpdate: boolean;
};

export type ReplacementOrderTableDtoResponse = {
  replacementOrderList: ReplacementOrderTableDto[];
  perms: ReplacementOrderTablePerms;
};

export type ReplacementOrderDetailDtoResponse = {
  replacementOrder: ReplacementOrderDetailDto;
  currentStep: number;
  needReview: boolean;

  perms: ReplacementOrderDetailPerms;
};

export type ReplacementOrderCreateContextDtoResponse = {
  softGrnList: SoftGrnSummaryDto[];
};

export type ReplacementOrderUpdateContextDtoResponse = {
  replacementOrder: ReplacementOrderDetailDto;
};

export type ReplacementOrderCreateDto = {
  title: string;
  softGrnId: string;
};

export type ReplacementOrderUpdateDto = {
  title: string;
};
