import { type ApplicationDtoStatus } from "@/features/application/entities/application";
import { type RecordDtoType } from "@/features/application/entities/record";
import { type PageListResponse } from "@/types/PageListResponse";

export type VendorDtoStatus = "ACTIVE" | "INACTIVE";

export type VendorDtoType = "SUBCONTRACTOR" | "SUPPLIER";

export type VendorRecordResponse = {
  recordId: string;
  recordTitle: string;
  createdAt: string;
  createBy: VendorCreatorDto;
  type: RecordDtoType;
  applicationStatus: ApplicationDtoStatus;
};

export type VendorCreatorDto = {
  userId: string;
  fullName: string;
};

export type VendorItemSourceResponse = {
  itemId: string;
  imageUrl: string;
  itemCode: string;
  itemName: string;
  itemSkuCode: string;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

type VendorBaseDto = {
  id: string;
  name: string;
  status: VendorDtoStatus;
  type: VendorDtoType;
  address: string;
  description: string;
  phone: string;
  createdAt: string;
};

export type VendorTableDto = VendorBaseDto;

export type VendorDetailDto = VendorBaseDto & {
  records: VendorRecordResponse[];
  itemSources: VendorItemSourceResponse[];
};

export type VendorTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;
};

export type VendorDetailPerms = {
  canUpdate: boolean;
  canViewItemDetail: boolean;
  canViewRecordDetail: boolean;
};

export type VendorTableDtoResponse = {
  page: PageListResponse<VendorTableDto>;
  perms: VendorTablePerms;
};

export type VendorDetailDtoResponse = {
  vendor: VendorDetailDto;
  perms: VendorDetailPerms;
};

export type VendorCreateContextDtoResponse = {};

export type VendorUpdateContextDtoResponse = {
  vendor: VendorDetailDto;

  canUpdateStatus: boolean;
  isPermittedToUpdateStatus: boolean;
  hasActiveRecords: boolean;
};

export type VendorCreateDto = {
  name: string;
  address: string;
  description: string;
  phone: string;
  type: VendorDtoType;
};

export type VendorUpdateDto = {
  name: string;
  address: string;
  description: string;
  phone: string;
  status: VendorDtoStatus;
  isUpdatingStatus: boolean;
};

export type UpdateVendorResponse = {
  id: string;

  statusUpdateApplied: boolean | null;
  statusWarningCode: string | null;
  statusWarningMessage: string | null;
};

export type VendorExportDto = VendorBaseDto & {
  createdAt: string;
};
