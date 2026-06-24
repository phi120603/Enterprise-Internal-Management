import { type ApplicationUi, type ApplicationUiStatus } from "../application";
import { type VendorTableUi } from "@/entities/vendor";
import { type SketchStatus } from "@/entities/sketch";
import { ITEM_CATEGORY, type ItemCategory } from "@/entities/item";

export const RECORD_UI_TYPE = {
  contract: "Hợp đồng",
  qttu: "Quyết toán tạm ứng (QTTU)",
} as const;

export type RecordUiType = (typeof RECORD_UI_TYPE)[keyof typeof RECORD_UI_TYPE];

export const RECORD_UI_ITEM_CATEGORY = {
  product: "Sản phẩm",
  material: "Nguyên liệu",
  testMaterial: "Nguyên liệu mẫu",
  testProduct: "Sản phẩm mẫu",
} as const;

export type RecordUiItemCategoryType =
  (typeof RECORD_UI_ITEM_CATEGORY)[keyof typeof RECORD_UI_ITEM_CATEGORY];

export const RECORD_ITEM_CATEGORY_DOMAIN_TO_UI: Record<
  ItemCategory,
  RecordUiItemCategoryType
> = {
  [ITEM_CATEGORY.product]: RECORD_UI_ITEM_CATEGORY.product,
  [ITEM_CATEGORY.material]: RECORD_UI_ITEM_CATEGORY.material,
  [ITEM_CATEGORY.testMaterial]: RECORD_UI_ITEM_CATEGORY.testMaterial,
  [ITEM_CATEGORY.testProduct]: RECORD_UI_ITEM_CATEGORY.testProduct,
};

export const RECORD_ITEM_CATEGORY_UI_TO_DOMAIN: Record<
  RecordUiItemCategoryType,
  ItemCategory
> = {
  [RECORD_UI_ITEM_CATEGORY.product]: ITEM_CATEGORY.product,
  [RECORD_UI_ITEM_CATEGORY.material]: ITEM_CATEGORY.material,
  [RECORD_UI_ITEM_CATEGORY.testMaterial]: ITEM_CATEGORY.testMaterial,
  [RECORD_UI_ITEM_CATEGORY.testProduct]: ITEM_CATEGORY.testProduct,
};

export type RecordCreatedByUi = {
  userId: string;
  name: string;
};

export type RecordSketchUi = {
  id: string;
  name: string;
  status: SketchStatus;
  type: string;
};

type RecordBaseUi = {
  id: string;
  title: string;
  createdAt: string;
  applicationCreatedAt: string;
  createdBy: RecordCreatedByUi;
  creatorName: string;
  type: RecordUiType;
  itemCategory: RecordUiItemCategoryType;
  vendor: VendorTableUi;
  vendorName: string;
  technicalSketch: RecordSketchUi;
  status: ApplicationUiStatus;
  approvalStep?: number;
  application: ApplicationUi;
};

export type RecordTableUi = RecordBaseUi & {
  isSoftGrnCreated: boolean;
};

export type RecordDetailUi = RecordBaseUi & {
  paymentAmount: string;
};
