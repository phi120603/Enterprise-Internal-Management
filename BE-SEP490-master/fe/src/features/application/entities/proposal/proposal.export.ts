import {
  EXCEL_COLUMN_TYPE,
  createExcelConfig,
  createExcelSchema,
  type ExcelSchema,
} from "@/lib";

const PROPOSAL_EXCEL_NAME = "Excel danh sach don duyet";

export type ProposalExportDomain = {
  id: string; // STT
  title: string;
  creator: string; // Nguoi tao
  createdAt: string; // Thoi gian
};

const schema = createExcelSchema<ProposalExportDomain>();

const proposalExcelSchema = schema({
  creator: {
    header: "Nguoi tao",
    required: true,
    width: 25,
  },

  createdAt: {
    header: "Ngay tao",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },
} satisfies ExcelSchema<ProposalExportDomain>);

export const proposalExcelExportConfig =
  createExcelConfig<ProposalExportDomain>(
    proposalExcelSchema,
    PROPOSAL_EXCEL_NAME,
  );
