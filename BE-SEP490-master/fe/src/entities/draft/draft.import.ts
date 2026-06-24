import {
  // EXCEL_COLUMN_TYPE,
  type ExcelSchema,
  createExcelConfig,
  createExcelSchema,
} from "@/lib";

const DRAFT_EXCEL_NAME = "Excel danh sách bản thô";
const TEMPLATE_DRAFT_EXCEL_NAME = "Template excel danh sách bản thô";

export type DraftImportFileRow = {
  collectionId: string;
  name: string;
  description: string;
};

const schema = createExcelSchema<DraftImportFileRow>();

const draftExcelSchema = schema({
  collectionId: {
    header: "ID bộ sưu tập",
    required: true,
    width: 20,
  },

  name: {
    header: "Tên bản thô",
    required: true,
    width: 20,
  },

  description: {
    header: "Mô tả",
    required: false,
    width: 30,
  },
} satisfies ExcelSchema<DraftImportFileRow>);

export const draftExcelImportConfig = createExcelConfig<DraftImportFileRow>(
  draftExcelSchema,
  DRAFT_EXCEL_NAME,
  TEMPLATE_DRAFT_EXCEL_NAME,
);
