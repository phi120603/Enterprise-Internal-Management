import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";

const SKETCH_IMPORT_EXCEL_NAME = "Excel nhập danh sách bản kỹ thuật";
const TEMPLATE_SKETCH_IMPORT_EXCEL_NAME =
  "Template excel nhập danh sách bản kỹ thuật";

export type SketchImportFileRow = {
  name: string;
  type: string;
  qualify: string;
  note: string;
};

const schema = createExcelSchema<SketchImportFileRow>();

const sketchImportSchema = schema({
  name: {
    header: "Tên bản kỹ thuật",
    required: true,
    width: 20,
  },

  type: {
    header: "Loại",
    required: true,
    width: 20,
  },

  qualify: {
    header: "Đánh giá",
    required: true,
    defaultValue: "",
    width: 30,
    map(value) {
      if (value == null) return "";
      return typeof value === "string" ? value : String(value);
    },
  },

  note: {
    header: "Ghi chú",
    required: true,
    defaultValue: "",
    width: 30,
    map(value) {
      if (value == null) return "";
      return typeof value === "string" ? value : String(value);
    },
  },
} satisfies ExcelSchema<SketchImportFileRow>);

export const sketchExcelImportConfig = createExcelConfig<SketchImportFileRow>(
  sketchImportSchema,
  SKETCH_IMPORT_EXCEL_NAME,
  TEMPLATE_SKETCH_IMPORT_EXCEL_NAME,
);
