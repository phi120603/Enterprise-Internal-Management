import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { type RecordUiType, type RecordUiItemCategoryType } from "./record.ui";

const RECORD_EXCEL_NAME = "Excel danh sách hồ sơ";

export type RecordExportDomain = {
  id: string;
  name: string;
  createdAt: string;
  type: RecordUiType;
  itemCategory: RecordUiItemCategoryType;
  vendorName: string;
};

const schema = createExcelSchema<RecordExportDomain>();

const recordExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Tiêu đề",
    required: true,
    width: 30,
  },

  createdAt: {
    header: "Ngày tạo",
    required: true,
    width: 25,
  },

  type: {
    header: "Loại hồ sơ",
    required: true,
    width: 20,
  },

  itemCategory: {
    header: "Loại hàng",
    required: true,
    width: 20,
  },

  vendorName: {
    header: "Nhà cung cấp / Nhà sản xuất",
    required: true,
    width: 40,
  },
} satisfies ExcelSchema<RecordExportDomain>);

export const recordExcelExportConfig = createExcelConfig<RecordExportDomain>(
  recordExcelSchema,
  RECORD_EXCEL_NAME,
);
