import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { ITEM_CATEGORY_UI, type ItemCategoryUi } from "@/entities/item";

const ITEM_OUTBOUND_EXCEL_NAME = "Excel danh sách xuất kho";

export type ItemOutboundExportDomain = {
  id: string;
  itemId?: string;
  image?: string;
  code?: string;
  name?: string;
  skuCode?: string;
  exportedQuantity: number;
  warehouseId?: string;
  warehouseName?: string;
  outboundNoteTitle?: string;
  itemCategory?: ItemCategoryUi;
};

const schema = createExcelSchema<ItemOutboundExportDomain>();

const itemOutboundExcelSchema = schema({
  id: {
    header: "ID xuất kho",
    required: false,
    width: 20,
  },
  itemId: {
    header: "ID hàng hóa",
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
    header: "Mã SKU",
    required: false,
    width: 20,
  },
  exportedQuantity: {
    header: "Số lượng xuất",
    required: true,
    width: 16,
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
  outboundNoteTitle: {
    header: "Đơn xuất kho",
    required: true,
    width: 24,
  },
  itemCategory: {
    header: "Danh mục",
    required: true,
    options: Object.values(ITEM_CATEGORY_UI),
    width: 18,
  },
} satisfies ExcelSchema<ItemOutboundExportDomain>);

export const itemOutboundExcelExportConfig =
  createExcelConfig<ItemOutboundExportDomain>(
    itemOutboundExcelSchema,
    ITEM_OUTBOUND_EXCEL_NAME,
  );
