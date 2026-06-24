import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";
import {
  VENDOR_STATUS_UI,
  VENDOR_TYPE_UI,
  type VendorStatusUi,
  type VendorTypeUi,
} from "./vendor.ui";

const VENDOR_EXCEL_NAME = "Excel danh sách nhà cung cấp";

export type VendorExportDomain = {
  id: string;
  name: string;
  type: VendorTypeUi;
  status: VendorStatusUi;
  createdAt: string;
};

const schema = createExcelSchema<VendorExportDomain>();

const vendorExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },
  name: {
    header: "Tên nhà cung cấp",
    required: true,
    width: 30,
  },
  type: {
    header: "Loại",
    required: true,
    options: Object.values(VENDOR_TYPE_UI),
    width: 22,
  },
  status: {
    header: "Trạng thái",
    required: true,
    options: Object.values(VENDOR_STATUS_UI),
    width: 22,
  },
  createdAt: {
    header: "Ngày tạo",
    required: true,
    width: 25,
  },
} satisfies ExcelSchema<VendorExportDomain>);

export const vendorExcelExportConfig = createExcelConfig<VendorExportDomain>(
  vendorExcelSchema,
  VENDOR_EXCEL_NAME,
);

export const vendorExcelConfig = vendorExcelExportConfig;

const VENDOR_ITEM_SOURCE_EXCEL_NAME =
  "Excel lịch sử nhập hàng của nhà cung cấp";

export type VendorItemSourceExportDomain = {
  itemCode: string;
  itemName: string;
  itemSkuCode: string;
  price: number;
  importedQuantity: number;
  deliveryDate: string;
};

const vendorItemSourceSchema =
  createExcelSchema<VendorItemSourceExportDomain>();

const vendorItemSourceExcelSchema = vendorItemSourceSchema({
  itemCode: {
    header: "Mã hàng",
    required: true,
    width: 20,
  },
  itemName: {
    header: "Tên hàng",
    required: true,
    width: 28,
  },
  itemSkuCode: {
    header: "Mã SKU",
    required: true,
    width: 20,
  },
  price: {
    header: "Giá nhập",
    required: true,
    width: 16,
  },
  importedQuantity: {
    header: "Số lượng nhập",
    required: true,
    width: 18,
  },
  deliveryDate: {
    header: "Ngày giao hàng",
    required: true,
    width: 20,
  },
} satisfies ExcelSchema<VendorItemSourceExportDomain>);

export const vendorItemSourceExcelExportConfig =
  createExcelConfig<VendorItemSourceExportDomain>(
    vendorItemSourceExcelSchema,
    VENDOR_ITEM_SOURCE_EXCEL_NAME,
  );

const VENDOR_RECORD_EXCEL_NAME = "Excel hồ sơ nhà cung cấp";

export type VendorRecordExportDomain = {
  recordTitle: string;
  type: string;
  applicationStatus: string;
  createdAt: string;
};

const vendorRecordSchema = createExcelSchema<VendorRecordExportDomain>();

const vendorRecordExcelSchema = vendorRecordSchema({
  recordTitle: {
    header: "Tên hồ sơ",
    required: true,
    width: 28,
  },
  type: {
    header: "Loại hồ sơ",
    required: true,
    width: 18,
  },
  applicationStatus: {
    header: "Trạng thái đơn",
    required: true,
    width: 22,
  },
  createdAt: {
    header: "Ngày tạo",
    required: true,
    width: 20,
  },
} satisfies ExcelSchema<VendorRecordExportDomain>);

export const vendorRecordExcelExportConfig =
  createExcelConfig<VendorRecordExportDomain>(
    vendorRecordExcelSchema,
    VENDOR_RECORD_EXCEL_NAME,
  );
