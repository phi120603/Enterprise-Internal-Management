import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { SOFT_ITEM_CATEGORY_UI, type SoftItemCategoryUi } from "./soft-item.ui";

const SOFT_ITEM_EXCEL_NAME = "Excel danh sách hàng hóa";

export type SoftItemExportDomain = {
  itemId?: string;
  image: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: SoftItemCategoryUi;
};

const schema = createExcelSchema<SoftItemExportDomain>();

const softItemExcelSchema = schema({
  itemId: {
    header: "ID",
    required: false,
    width: 20,
  },
  image: {
    header: "Hình ảnh",
    required: false,
    width: 24,
  },
  code: {
    header: "Mã hàng",
    required: true,
    width: 20,
  },
  name: {
    header: "Tên hàng hóa",
    required: true,
    width: 24,
  },
  skuCode: {
    header: "Ma SKU",
    required: false,
    width: 20,
  },
  importedQuantity: {
    header: "Số lượng nhập",
    required: true,
    width: 16,
  },
  passedQuantity: {
    header: "Số lượng đạt",
    required: true,
    width: 16,
  },
  failedQuantity: {
    header: "Số lượng lỗi",
    required: true,
    width: 20,
  },
  warehouseId: {
    header: "Mã kho",
    required: true,
    width: 18,
  },
  warehouseName: {
    header: "Tên kho",
    required: true,
    width: 24,
  },
  itemCategory: {
    header: "Danh mục",
    required: true,
    options: Object.values(SOFT_ITEM_CATEGORY_UI),
    width: 18,
  },
} satisfies ExcelSchema<SoftItemExportDomain>);

export const softItemExcelExportConfig =
  createExcelConfig<SoftItemExportDomain>(
    softItemExcelSchema,
    SOFT_ITEM_EXCEL_NAME,
  );
