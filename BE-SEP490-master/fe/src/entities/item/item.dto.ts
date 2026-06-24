import { type VendorDtoType } from "@/entities/vendor";
import { type PageListResponse } from "@/types/PageListResponse";

export type ItemCategoryDto =
  | "MATERIAL"
  | "PRODUCT"
  | "TEST_MATERIAL"
  | "TEST_PRODUCT";

export type ItemStatusDto = "ACTIVE" | "INACTIVE" | "DISCONTINUED";

export type ItemWarehouseDto = {
  warehouseId: string;
  warehouseName: string;
};

export type ItemVendorSourceVendorDto = {
  /** Backend có thể trả UUID dạng string. */
  vendorId: number | string;
  vendorName: string;
  vendorType: VendorDtoType;
};

export type ItemVendorSourceDto = {
  vendor: ItemVendorSourceVendorDto;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

export type ItemOutboundNoteDto = {
  outboundNoteId: string;
  outboundNoteTitle: string;
};

export type ItemOutboundDto = {
  outboundNote: ItemOutboundNoteDto;
  exportQuantity: number;
  createAt: string;
};

type ItemBaseDto = {
  id: string;
  imageUrl: string;
  code: string;
  name: string;
  skuCode: string;
  quantity: number;
  sampleQuantity: number;
  weightedAverage: number;
  warehouse: ItemWarehouseDto;
  itemCategory: ItemCategoryDto;
  itemStatus: ItemStatusDto;
  lastUpdatedAt: string;
};

export type ItemTableDto = ItemBaseDto;

export type ItemDetailDto = ItemBaseDto & {
  actualDescription?: string;
  vendorSources: ItemVendorSourceDto[];
  sampleVendorSources: ItemVendorSourceDto[];
  itemOutboundResponses: ItemOutboundDto[];
  sampleItemOutboundResponses: ItemOutboundDto[];
};

export type ItemTablePerms = {
  canViewDetail: boolean;
};

export type ItemDetailPerms = {
  canUpdate: boolean;
  canViewVendorDetail: boolean;
  canViewOutboundNoteDetail: boolean;
};

export type ItemTableDtoResponse = {
  page: PageListResponse<ItemTableDto>;
  perms: ItemTablePerms;
};

export type ItemDetailDtoResponse = {
  item: ItemDetailDto;
  perms: ItemDetailPerms;
};

export type ItemUpdateContextDtoResponse = {
  item: ItemDetailDto;
};

export type ItemUpdateDto = {
  code: string;
  name: string;
  skuCode: string;
  actualDescription: string;
};

export type ItemExportDto = ItemBaseDto;
