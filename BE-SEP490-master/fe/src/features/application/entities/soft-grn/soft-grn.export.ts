import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const SOFT_GRN_EXCEL_NAME = "Excel danh sách Soft GRN";

export type SoftGrnExportDomain = {
  id: string;
  title: string;
  recordName: string;
  createdBy: string;
  createdAt: string;
  itemCount: number;
};

const schema = createExcelSchema<SoftGrnExportDomain>();

const softGrnExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 15,
  },
  title: {
    header: "Tiêu đề",
    required: true,
    width: 20,
  },
  recordName: {
    header: "Bản ghi sản xuất",
    required: true,
    width: 25,
  },
  createdBy: {
    header: "Người tạo",
    required: true,
    width: 15,
  },
  createdAt: {
    header: "Ngày tạo",
    required: true,
    width: 15,
  },
  itemCount: {
    header: "Số lượng mục",
    required: true,
    width: 12,
  },
} satisfies ExcelSchema<SoftGrnExportDomain>);

export const softGrnExcelExportConfig = createExcelConfig<SoftGrnExportDomain>(
  softGrnExcelSchema,
  SOFT_GRN_EXCEL_NAME,
);

export const softGrnExcelConfig = softGrnExcelExportConfig;
