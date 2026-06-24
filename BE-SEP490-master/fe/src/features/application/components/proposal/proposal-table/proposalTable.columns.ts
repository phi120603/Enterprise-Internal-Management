import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const proposalCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.proposal,
);

export const PROPOSAL_TABLE_COLUMNS = [
  commonCol("index"),
  proposalCol("title"),
  proposalCol("creator"),
  proposalCol("type"),
  proposalCol("status"),
  proposalCol("createdAt"),
  proposalCol("approvalStep"),
  commonCol("action", "actionXWide"),
];
