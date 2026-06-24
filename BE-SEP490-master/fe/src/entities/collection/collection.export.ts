import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const COLLECTION_EXCEL_NAME = "Excel danh sách bộ sưu tập";

export type CollectionExportDomain = {
  id: string;
  name: string;
};

const schema = createExcelSchema<CollectionExportDomain>();

const collectionExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Tên bộ sưu tập",
    required: true,
    width: 30,
  },
} satisfies ExcelSchema<CollectionExportDomain>);

export const collectionExcelExportConfig =
  createExcelConfig<CollectionExportDomain>(
    collectionExcelSchema,
    COLLECTION_EXCEL_NAME,
  );
