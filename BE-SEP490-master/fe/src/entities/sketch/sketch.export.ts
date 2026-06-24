import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";
import { stripHtmlTags } from "@/lib";
// import { SKETCH_UI_STATUS } from "./sketch.ui";

const SKETCH_EXCEL_NAME = "Excel danh sách bản kỹ thuật";

export type SketchExportDomain = {
  id: string;
  name: string;
  type: string;
  draftName: string;
  qualify: string;
  note: string;
  // status: SketchStatus;
  // createdAt: string; // formatted for UI
};

const schema = createExcelSchema<SketchExportDomain>();

const sketchExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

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

  draftName: {
    header: "Bản thô",
    required: true,
    width: 20,
  },

  qualify: {
    header: "Đánh giá",
    required: true,
    width: 30,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },

  note: {
    header: "Ghi chú",
    required: true,
    width: 30,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },

  // status: {
  //   header: "Trạng thái",
  //   required: true,
  //   options: Object.values(SKETCH_UI_STATUS),
  //   width: 20,

  //   map(value) {
  //     if (value === SKETCH_UI_STATUS.approved) return SKETCH_STATUS.approved;
  //     if (value === SKETCH_UI_STATUS.rejected) return SKETCH_STATUS.rejected;

  //     throw new Error("Trạng thái không hợp lệ");
  //   },
  // },

  // createdAt: {
  //   header: "Ngày tạo",
  //   required: true,
  //   type: EXCEL_COLUMN_TYPE.date,
  //   width: 20,
  // },
} satisfies ExcelSchema<SketchExportDomain>);

export const sketchExcelExportConfig = createExcelConfig<SketchExportDomain>(
  sketchExcelSchema,
  SKETCH_EXCEL_NAME,
);

export const sketchExcelConfig = sketchExcelExportConfig;

/* Fabric Category Sketch export */
const FABRIC_CATEGORY_SKETCH_EXCEL_NAME = "Excel danh mục vải bản kỹ thuật";

export type FabricCategorySketchExportDomain = {
  id: string;
  name: string;
  code: string;
  material: string;
  unit: string;
  qualify: string;
  note: string;
};

const fabricSchema = createExcelSchema<FabricCategorySketchExportDomain>();

const fabricCategorySketchExcelSchema = fabricSchema({
  id: { header: "ID", required: true, width: 20 },
  name: { header: "Tên vải", required: true, width: 25 },
  code: { header: "Mã vải", required: true, width: 20 },
  material: { header: "Chất liệu", required: true, width: 20 },
  unit: { header: "Đơn vị", required: true, width: 15 },
  qualify: {
    header: "Đánh giá",
    required: true,
    width: 30,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },
  note: {
    header: "Ghi chú",
    required: true,
    width: 30,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },
} satisfies ExcelSchema<FabricCategorySketchExportDomain>);

export const fabricCategorySketchExcelExportConfig =
  createExcelConfig<FabricCategorySketchExportDomain>(
    fabricCategorySketchExcelSchema,
    FABRIC_CATEGORY_SKETCH_EXCEL_NAME,
  );
