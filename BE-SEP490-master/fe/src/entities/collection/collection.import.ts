import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const COLLECTION_EXCEL_NAME = "Excel danh sách bộ sưu tập";
const TEMPLATE_COLLECTION_EXCEL_NAME = "Template excel danh sách bộ sưu tập";

export type CollectionImportFileRow = {
  name: string;
  code: string;
};

const schema = createExcelSchema<CollectionImportFileRow>();

const collectionExcelSchema = schema({
  name: {
    header: "Tên bộ sưu tập",
    required: true,
    width: 30,
  },
  code: {
    header: "Mã bộ sưu tập",
    required: true,
    width: 30,
  },
} satisfies ExcelSchema<CollectionImportFileRow>);

export const collectionExcelImportConfig =
  createExcelConfig<CollectionImportFileRow>(
    collectionExcelSchema,
    COLLECTION_EXCEL_NAME,
    TEMPLATE_COLLECTION_EXCEL_NAME,
  );
