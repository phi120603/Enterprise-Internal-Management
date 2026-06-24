import {
  EXCEL_COLUMN_TYPE,
  createExcelConfig,
  createExcelSchema,
  type ExcelSchema,
} from "@/lib";
import {
  APPLICATION_UI_STATUS,
  APPLICATION_UI_TYPE,
  type ApplicationUiStatus,
  type ApplicationUiType,
} from "./application.ui";

const APPLICATION_IMPORT_EXCEL_NAME = "Excel nhập danh sách đơn duyệt";
const TEMPLATE_APPLICATION_IMPORT_EXCEL_NAME =
  "Template excel nhập danh sách đơn duyệt";

export type ApplicationImportFileRow = {
  title: string;
  creator: string;
  type: ApplicationUiType;
  status: ApplicationUiStatus;
  createdAt: string;
};

const schema = createExcelSchema<ApplicationImportFileRow>();

const applicationImportSchema = schema({
  title: {
    header: "Tiêu đề",
    required: true,
    width: 25,
  },

  creator: {
    header: "Người tạo",
    required: true,
    width: 25,
  },

  type: {
    header: "Loại đơn",
    required: true,
    options: Object.values(APPLICATION_UI_TYPE),
    width: 25,
  },

  status: {
    header: "Trạng thái",
    required: true,
    options: Object.values(APPLICATION_UI_STATUS),
    width: 25,
  },

  createdAt: {
    header: "Ngày tạo",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },
} satisfies ExcelSchema<ApplicationImportFileRow>);

export const applicationExcelImportConfig =
  createExcelConfig<ApplicationImportFileRow>(
    applicationImportSchema,
    APPLICATION_IMPORT_EXCEL_NAME,
    TEMPLATE_APPLICATION_IMPORT_EXCEL_NAME,
  );
