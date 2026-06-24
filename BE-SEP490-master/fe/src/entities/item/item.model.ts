import { type VendorType } from "@/entities/vendor";

export const ITEM_CATEGORY = {
  material: "material",
  product: "product",
  testMaterial: "testMaterial",
  testProduct: "testProduct",
} as const;

export type ItemCategory = (typeof ITEM_CATEGORY)[keyof typeof ITEM_CATEGORY];

export function isItemMaterialCategory(cat: ItemCategory): boolean {
  return cat === ITEM_CATEGORY.material || cat === ITEM_CATEGORY.testMaterial;
}

export function isItemProductCategory(cat: ItemCategory): boolean {
  return cat === ITEM_CATEGORY.product || cat === ITEM_CATEGORY.testProduct;
}

export function isItemTestCategory(cat: ItemCategory): boolean {
  return (
    cat === ITEM_CATEGORY.testMaterial || cat === ITEM_CATEGORY.testProduct
  );
}

export const ITEM_STATUS = {
  active: "active",
  inactive: "inactive",
  discontinued: "discontinued",
} as const;

export type ItemStatus = (typeof ITEM_STATUS)[keyof typeof ITEM_STATUS];

type ItemBase = {
  id: string;
  image: string;
  code: string;
  name: string;
  skuCode: string;
  quantity: number;
  sampleQuantity: number;
  weightedAverage: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: ItemCategory;
  itemStatus: ItemStatus;
  lastUpdated: string;
};

export type ItemTableDomain = ItemBase;

export type ItemVendorSourceVendorDomain = {
  vendorId: string;
  vendorName: string;
  vendorType: VendorType;
};

export type ItemVendorSourceDomain = {
  vendor: ItemVendorSourceVendorDomain;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

export type ItemOutboundNoteDomain = {
  outboundNoteId: string;
  outboundNoteTitle: string;
};

export type ItemOutboundDomain = {
  outboundNote: ItemOutboundNoteDomain;
  exportQuantity: number;
  createdAt: string;
};

export type ItemDetailDomain = ItemBase & {
  description: string;
  vendorSources: ItemVendorSourceDomain[];
  sampleVendorSources: ItemVendorSourceDomain[];
  itemOutbounds: ItemOutboundDomain[];
  sampleItemOutbounds: ItemOutboundDomain[];
};

export type ItemTablePermsDomain = {
  canViewDetail: boolean;
};

export type ItemDetailPermsDomain = {
  canUpdate: boolean;
  canViewVendorDetail: boolean;
  canViewOutboundNoteDetail: boolean;
};

export type ItemTableResponseDomain = {
  page: {
    items: ItemTableDomain[];
    total: number;
  };
  perms: ItemTablePermsDomain;
};

export type ItemDetailResponseDomain = {
  item: ItemDetailDomain;
  perms: ItemDetailPermsDomain;
};

export type ItemUpdateContextDomain = {
  item: ItemDetailDomain;
};
