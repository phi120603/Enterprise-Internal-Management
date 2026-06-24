import { type DraftDetailDtoResponse } from "@/entities/draft";
import { type ApplicationDto } from "../application";
import { type SketchDetailDtoResponse } from "@/entities/sketch";

export type ProposalDtoType = "DRAFT" | "SKETCH";

type ProposalBaseDto = {
  id: string;
  proposalDescription: string;
  proposalType: ProposalDtoType | null;
  draftId?: string;
  technicalSketchId?: string;
  application: ApplicationDto;
};

export type ProposalTableDto = ProposalBaseDto;

export type ProposalDetailDto = ProposalBaseDto;

export type ProposalTablePerms = {
  canViewDetail: boolean;

  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type ProposalDetailPerms = {
  canReview: boolean;
};

export type ProposalTableDtoResponse = {
  proposalList: ProposalTableDto[];
  perms: ProposalTablePerms;
};

export type ProposalDetailDtoResponse = {
  proposal: ProposalDetailDto;
  currentStep: number;
  needReview: boolean;

  draft: DraftDetailDtoResponse | null;
  sketch: SketchDetailDtoResponse | null;

  perms: ProposalDetailPerms;
};

export type ProposalExportDto = ProposalBaseDto;
