import { type ApplicationDomain } from "../application";
import { type DraftDetailResponseDomain } from "@/entities/draft";
import { type SketchDetailResponseDomain } from "@/entities/sketch";

export const PROPOSAL_TYPE = {
  draft: "DRAFT",
  sketch: "SKETCH",
} as const;

export type ProposalType = (typeof PROPOSAL_TYPE)[keyof typeof PROPOSAL_TYPE];

type ProposalBase = {
  id: string;
  title: string;
  type: ProposalType;
  description: string;
  creator: string;
  createdAt: string;
  application: ApplicationDomain;
  draftId?: string;
  technicalSketchId?: string;
};

export type ProposalTableDomain = ProposalBase;

export type ProposalDetailDomain = ProposalTableDomain;

export type ProposalTablePermsDomain = {
  canViewDetail: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type ProposalDetailPermsDomain = {
  canReview: boolean;
};

export type ProposalTableResponseDomain = {
  proposalList: ProposalTableDomain[];
  perms: ProposalTablePermsDomain;
};

export type ProposalDetailResponseDomain = {
  proposal: ProposalDetailDomain;
  currentStep: number;
  needReview: boolean;
  draft: DraftDetailResponseDomain | null;
  sketch: SketchDetailResponseDomain | null;
  perms: ProposalDetailPermsDomain;
};
