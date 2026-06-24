import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const FABRIC_EXCEL_NAME = "Excel danh sách vải";

export type FabricExportDomain = {
  id: string;
  name: string;
  code: string;
  material: string;
  note: string;
};

const schema = createExcelSchema<FabricExportDomain>();

const fabricExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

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
} satisfies ExcelSchema<FabricExportDomain>);

export const fabricExcelExportConfig = createExcelConfig<FabricExportDomain>(
  fabricExcelSchema,
  FABRIC_EXCEL_NAME,
);

export const fabricExcelConfig = fabricExcelExportConfig;
