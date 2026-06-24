import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const FABRIC_EXCEL_NAME = "Excel danh sách vải";
const TEMPLATE_FABRIC_EXCEL_NAME = "Template excel danh sách vải";

export type FabricImportFileRow = {
  name: string;
  code: string;
  material: string;
  note: string;
};

const schema = createExcelSchema<FabricImportFileRow>();

const fabricExcelSchema = schema({
  name: {
    header: "Tên vải",
    required: true,
    width: 30,
  },

  code: {
    header: "Mã vải",
    required: true,
    width: 20,
  },

  material: {
    header: "Chất liệu",
    required: true,
    width: 25,
  },

  note: {
    header: "Ghi chú",
    required: false,
    width: 40,
  },
} satisfies ExcelSchema<FabricImportFileRow>);

export const fabricExcelImportConfig = createExcelConfig<FabricImportFileRow>(
  fabricExcelSchema,
  FABRIC_EXCEL_NAME,
  TEMPLATE_FABRIC_EXCEL_NAME,
);
