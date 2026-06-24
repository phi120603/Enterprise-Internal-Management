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

const APPLICATION_EXCEL_NAME = "Excel danh sách đơn duyệt";

export type ApplicationExportDomain = {
  id: string; // STT
  title: string;
  creator: string; // Người tạo
  type: ApplicationUiType; // Loại đơn
  status: ApplicationUiStatus; // Trạng thái
  createdAt: string; // Thời gian
};

const schema = createExcelSchema<ApplicationExportDomain>();

const applicationExcelSchema = schema({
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
} satisfies ExcelSchema<ApplicationExportDomain>);

export const applicationExcelExportConfig =
  createExcelConfig<ApplicationExportDomain>(
    applicationExcelSchema,
    APPLICATION_EXCEL_NAME,
  );

export const applicationExcelConfig = applicationExcelExportConfig;
