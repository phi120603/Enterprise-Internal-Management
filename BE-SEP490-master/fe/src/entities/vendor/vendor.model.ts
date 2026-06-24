import { type RecordType } from "@/features/application/entities/record";
import { type ApplicationStatus } from "@/features/application/entities/application";

export const VENDOR_STATUS = {
  active: "active",
  inactive: "inactive",
} as const;

export type VendorStatus = (typeof VENDOR_STATUS)[keyof typeof VENDOR_STATUS];

export const VENDOR_TYPE = {
  subcontractor: "subcontractor",
  supplier: "supplier",
} as const;

export type VendorType = (typeof VENDOR_TYPE)[keyof typeof VENDOR_TYPE];

export type VendorCreatorDomain = {
  userId: string;
  fullName: string;
};

export type VendorRecordDomain = {
  recordId: string;
  recordTitle: string;
  createdAt: string;
  createdBy: VendorCreatorDomain;
  type: RecordType;
  applicationStatus: ApplicationStatus;
};

export type VendorItemSourceDomain = {
  itemId: string;
  imageUrl: string;
  itemCode: string;
  itemName: string;
  itemSkuCode: string;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

type VendorBase = {
  id: string;
  name: string;
  status: VendorStatus;
  type: VendorType;
  address: string;
  description: string;
  phone: string;
  createdAt: string;
};

export type VendorTableDomain = VendorBase;

export type VendorDetailDomain = VendorBase & {
  records: VendorRecordDomain[];
  itemSources: VendorItemSourceDomain[];
};

export type VendorTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
};

export type VendorDetailPermsDomain = {
  canUpdate: boolean;
  canViewItemDetail: boolean;
  canViewRecordDetail: boolean;
};

export type VendorTableResponseDomain = {
  page: {
    items: VendorTableDomain[];
    total: number;
  };
  perms: VendorTablePermsDomain;
};

export type VendorDetailResponseDomain = {
  vendor: VendorDetailDomain;
  perms: VendorDetailPermsDomain;
};

export type VendorCreateContextDomain = Record<string, never>;

export type VendorUpdateContextDomain = {
  vendor: VendorDetailDomain;
  canUpdateStatus: boolean;
  isPermittedToUpdateStatus: boolean;
  hasActiveRecords: boolean;
};
