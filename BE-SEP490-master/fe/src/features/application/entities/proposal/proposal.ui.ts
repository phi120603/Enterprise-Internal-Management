import { type ApplicationUi } from "../application";

export const PROPOSAL_UI_TYPE = {
  draft: "DRAFT",
  sketch: "SKETCH",
} as const;

export type ProposalUiType =
  (typeof PROPOSAL_UI_TYPE)[keyof typeof PROPOSAL_UI_TYPE];

type ProposalBaseUi = {
  id: string;
  title: string;
  type: ProposalUiType;
  description: string;
  createdAt: string;
  fullName: string;
  approvalStep?: number;
  application: ApplicationUi;
  draftId?: string;
  technicalSketchId?: string;
};

export type ProposalTableUi = ProposalBaseUi;

export type ProposalDetailUi = ProposalTableUi;
