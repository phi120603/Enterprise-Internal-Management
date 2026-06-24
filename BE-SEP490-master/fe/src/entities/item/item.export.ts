import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import {
  ITEM_CATEGORY_UI,
  ITEM_STATUS_UI,
  type ItemCategoryUi,
  type ItemStatusUi,
} from "./item.ui";

const ITEM_EXCEL_NAME = "Excel danh sách hàng hóa";

export type ItemExportDomain = {
  id: string;
  image: string;
  code: string;
  name: string;
  skuCode: string;
  quantity: number;
  sampleQuantity: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: ItemCategoryUi;
  itemStatus: ItemStatusUi;
  lastUpdated: string;
};

const schema = createExcelSchema<ItemExportDomain>();

const itemExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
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
  quantity: {
    header: "Số lượng",
    required: true,
    width: 16,
  },
  sampleQuantity: {
    header: "Số lượng mẫu",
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
    options: Object.values(ITEM_CATEGORY_UI),
    width: 18,
  },
  itemStatus: {
    header: "Trạng thái",
    required: true,
    options: Object.values(ITEM_STATUS_UI),
    width: 18,
  },
  lastUpdated: {
    header: "Cập nhật lần cuối",
    required: true,
    width: 24,
  },
} satisfies ExcelSchema<ItemExportDomain>);

export const itemExcelExportConfig = createExcelConfig<ItemExportDomain>(
  itemExcelSchema,
  ITEM_EXCEL_NAME,
);

const VENDOR_SOURCE_EXCEL_NAME = "Excel lịch sử nhập hàng";

export type ItemVendorSourceExportDomain = {
  vendorName: string;
  vendorType: string;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

const vendorSourceSchema = createExcelSchema<ItemVendorSourceExportDomain>();

const itemVendorSourceExcelSchema = vendorSourceSchema({
  vendorName: {
    header: "Nhà cung cấp",
    required: true,
    width: 24,
  },
  vendorType: {
    header: "Loại nhà cung cấp",
    required: true,
    width: 24,
  },
  price: {
    header: "Giá nhập",
    required: true,
    width: 16,
  },
  importedQuantity: {
    header: "Số lượng nhập",
    required: true,
    width: 16,
  },
  deliveryDate: {
    header: "Ngày giao hàng",
    required: true,
    width: 20,
  },
} satisfies ExcelSchema<ItemVendorSourceExportDomain>);

export const itemVendorSourceExcelExportConfig =
  createExcelConfig<ItemVendorSourceExportDomain>(
    itemVendorSourceExcelSchema,
    VENDOR_SOURCE_EXCEL_NAME,
  );

const OUTBOUND_EXCEL_NAME = "Excel lịch sử xuất hàng";

export type ItemOutboundExportDomain = {
  outboundNoteId: string;
  outboundNoteTitle: string;
  exportQuantity: number;
  createdAt: string;
};

const outboundSchema = createExcelSchema<ItemOutboundExportDomain>();

const itemOutboundExcelSchema = outboundSchema({
  outboundNoteId: {
    header: "Mã đơn xuất kho",
    required: true,
    width: 24,
  },
  outboundNoteTitle: {
    header: "Đơn xuất kho",
    required: true,
    width: 28,
  },
  exportQuantity: {
    header: "Số lượng xuất",
    required: true,
    width: 16,
  },
  createdAt: {
    header: "Ngày tạo",
    required: true,
    width: 20,
  },
} satisfies ExcelSchema<ItemOutboundExportDomain>);

export const itemOutboundExcelExportConfig =
  createExcelConfig<ItemOutboundExportDomain>(
    itemOutboundExcelSchema,
    OUTBOUND_EXCEL_NAME,
  );
