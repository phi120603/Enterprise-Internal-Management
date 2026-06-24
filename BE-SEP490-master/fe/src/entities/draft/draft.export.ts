import {
  // EXCEL_COLUMN_TYPE,
  type ExcelSchema,
  createExcelConfig,
  createExcelSchema,
} from "@/lib";
import { stripHtmlTags } from "@/lib";
import { DRAFT_UI_STATUS } from "./draft.ui";
import { type DraftUiStatus } from "./draft.ui";

const DRAFT_EXCEL_NAME = "Excel danh sách bản thô";

export type DraftExportDomain = {
  id: string;
  name: string;
  collection: string;
  status: DraftUiStatus;
  description: string;
  version: number;
  // category: string;
  // productionPlan: string;
  // createdAt: string;
};

const schema = createExcelSchema<DraftExportDomain>();

const draftExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Tên bản thô",
    required: true,
    width: 20,
  },

  collection: {
    header: "Bộ sưu tập",
    required: true,
    width: 20,
  },

  status: {
    header: "Trạng thái",
    required: true,
    options: Object.values(DRAFT_UI_STATUS),
    width: 20,
  },

  description: {
    header: "Mô tả",
    required: false,
    width: 30,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },

  version: {
    header: "Phiên bản",
    required: true,
    width: 20,
  },

  // category: {
  //   header: "Danh mục",
  //   required: true,
  //   width: 20,
  // },

  // productionPlan: {
  //   header: "Kế hoạch sản xuất",
  //   required: true,
  //   width: 20,
  // },

  // createdAt: {
  //   header: "Ngày tạo",
  //   required: true,
  //   type: EXCEL_COLUMN_TYPE.date,
  //   width: 20,
  // },
} satisfies ExcelSchema<DraftExportDomain>);

export const draftExcelExportConfig = createExcelConfig<DraftExportDomain>(
  draftExcelSchema,
  DRAFT_EXCEL_NAME,
);
