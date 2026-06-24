import { type ApplicationUiStatus } from "@/features/application/entities/application";
import { type RecordUiType } from "@/features/application/entities/record";

export const VENDOR_STATUS_UI = {
  active: "Đang hoạt động",
  inactive: "Ngừng hoạt động",
} as const;

export type VendorStatusUi =
  (typeof VENDOR_STATUS_UI)[keyof typeof VENDOR_STATUS_UI];

export const VENDOR_TYPE_UI = {
  subcontractor: "Nhà sản xuất",
  supplier: "Nhà cung cấp",
} as const;

export type VendorTypeUi = (typeof VENDOR_TYPE_UI)[keyof typeof VENDOR_TYPE_UI];

export type VendorCreatorUi = {
  userId: string;
  fullName: string;
};

export type VendorRecordUi = {
  recordId: string;
  recordTitle: string;
  createdAt: string;
  createdBy: VendorCreatorUi;
  type: RecordUiType;
  applicationStatus: ApplicationUiStatus;
};

export type VendorItemSourceUi = {
  itemId: string;
  imageUrl: string;
  itemCode: string;
  itemName: string;
  itemSkuCode: string;
  price: string;
  importedQuantity: number;
  deliveryDate: string;
};

type VendorBaseUi = {
  id: string;
  name: string;
  status: VendorStatusUi;
  type: VendorTypeUi;
  address: string;
  description: string;
  phone: string;
  createdAt: string;
};

export type VendorTableUi = VendorBaseUi;

export type VendorDetailUi = VendorBaseUi & {
  records: VendorRecordUi[];
  itemSources: VendorItemSourceUi[];
};
