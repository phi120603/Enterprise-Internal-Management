import { type ItemCategoryDto, type ItemTableDto } from "@/entities/item";
import {
  type SoftItemDto,
  type SoftItemCreateDto,
  type SoftItemUpdateDto,
} from "@/entities/soft-item";
import { type ApplicationDto, type ApplicationDtoStatus } from "../application";
import { type RecordDetailDto, type RecordSummaryDto } from "../record";
import {
  type ReplacementOrderDetailDto,
  type ReplacementOrderSummaryDto,
} from "../replacement-order";
import { type WarehouseSummaryDto } from "@/entities/warehouse";
import { type SketchDetailDtoResponse } from "@/entities/sketch/sketch.dto";

export type SoftGrnCreatedByDto = {
  userId: string;
  fullName: string;
};

export type SoftGrnVendorDto = {
  vendorId: string;
  vendorName: string;
};

export type SoftGrnSketchDto = {
  sketchId: string;
  sketchName: string;
};

export type SoftGrnRecordDto = {
  recordId: string;
  recordTitle: string;
  itemCategory: ItemCategoryDto;
  sketch: SoftGrnSketchDto;
  vendor: SoftGrnVendorDto;
};

export type SoftGrnReplacementOrderDto = {
  replacementOrderId: string;
  replacementOrderTitle: string;
};

export type SoftGrnItemDto = SoftItemDto;

type SoftGrnBaseDto = {
  id: string;
  title: string;
  createdAt: string;
  createdBy: SoftGrnCreatedByDto;
  record: SoftGrnRecordDto;
  replacementOrder: SoftGrnReplacementOrderDto | null;
  application: ApplicationDto;
};

export type SoftGrnSummaryDto = {
  softGrnId: string;
  softGrnTitle: string;
  softGrnStatus: ApplicationDtoStatus;

  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type SoftGrnTableDto = SoftGrnBaseDto & {
  qcCreated: boolean;
  qcApproved: boolean;
  roCreated: boolean;
  hardGrnCreated: boolean;
};

export type SoftGrnDetailDto = SoftGrnBaseDto & {
  items: SoftGrnItemDto[];
};

export type SoftGrnTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type SoftGrnDetailPerms = {
  canReview: boolean;
  canUpdate: boolean;
};

export type SoftGrnTableDtoResponse = {
  softGrnList: SoftGrnTableDto[];
  perms: SoftGrnTablePerms;
};

export type SoftGrnDetailDtoResponse = {
  softGrn: SoftGrnDetailDto;
  currentStep: number;
  needReview: boolean;

  sketch: SketchDetailDtoResponse;

  perms: SoftGrnDetailPerms;
};

export type SoftGrnCreateContextDtoResponse = {
  recordList: RecordSummaryDto[];
  replacementOrderList: ReplacementOrderSummaryDto[];

  materialWarehouseList: WarehouseSummaryDto[];
  productWarehouseList: WarehouseSummaryDto[];

  productList: ItemTableDto[];
  materialList: ItemTableDto[];
};

export type SoftGrnUpdateContextDtoResponse = {
  softGrn: SoftGrnDetailDto;
  record: RecordDetailDto | null;
  replacementOrder: ReplacementOrderDetailDto | null;
  sketch: SketchDetailDtoResponse | null;

  materialWarehouseList: WarehouseSummaryDto[];
  productWarehouseList: WarehouseSummaryDto[];

  productList: ItemTableDto[];
  materialList: ItemTableDto[];

  // Backward-compatible with both API shapes.
  isMadeFromRecord?: boolean;
  isMadeFromReplacementOrder?: boolean;
  madeFromRecord?: boolean;
  madeFromReplacementOrder?: boolean;
};

export type SoftGrnCreateItemDto = Omit<
  SoftItemCreateDto,
  "passedQuantity" | "failedQuantity" | "note"
>;

export type SoftGrnUpdateItemDto = Omit<
  SoftItemUpdateDto,
  "passedQuantity" | "failedQuantity" | "note"
>;

export type SoftGrnCreateDto = {
  title: string;
  recordId: string;
  replacementOrderId?: string;
  items: SoftGrnCreateItemDto[];
};

export type SoftGrnUpdateDto = {
  title: string;
  items: SoftGrnUpdateItemDto[];
};
