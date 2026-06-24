import { type VendorTypeUi } from "@/entities/vendor";
import { type ItemCategory, type ItemStatus } from "./item.model";

export const ITEM_CATEGORY_UI: Record<ItemCategory, string> = {
  material: "Nguyên liệu",
  product: "Sản phẩm",
  testMaterial: "Nguyên liệu mẫu",
  testProduct: "Sản phẩm mẫu",
} as const;

export type ItemCategoryUi =
  (typeof ITEM_CATEGORY_UI)[keyof typeof ITEM_CATEGORY_UI];

export const ITEM_STATUS_UI: Record<ItemStatus, string> = {
  active: "Đang hoạt động",
  inactive: "Tạm ngừng",
  discontinued: "Ngừng kinh doanh",
} as const;

export type ItemStatusUi = (typeof ITEM_STATUS_UI)[keyof typeof ITEM_STATUS_UI];

type ItemBaseUi = {
  id: string;
  imageUrl: string;
  code: string;
  name: string;
  skuCode: string;
  quantity: number;
  sampleQuantity: number;
  weightedAverage: string;
  weightedAverageValue: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: ItemCategoryUi;
  itemStatus: ItemStatusUi;
  lastUpdated: string;
  lastUpdatedAt: string;
};

export type ItemTableUi = ItemBaseUi;

export type ItemVendorSourceVendorUi = {
  vendorId: string;
  vendorName: string;
  vendorType: VendorTypeUi;
};

export type ItemVendorSourceUi = {
  vendor: ItemVendorSourceVendorUi;
  price: string;
  importedQuantity: number;
  deliveryDate: string;
};

export type ItemOutboundNoteUi = {
  outboundNoteId: string;
  outboundNoteTitle: string;
};

export type ItemOutboundUi = {
  outboundNote: ItemOutboundNoteUi;
  exportQuantity: number;
  createdAt: string;
};

export type ItemDetailUi = ItemBaseUi & {
  description: string;
  vendorSources: ItemVendorSourceUi[];
  itemOutbounds: ItemOutboundUi[];
};
