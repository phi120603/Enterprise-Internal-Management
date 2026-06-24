import { type ProposalDtoType } from "./proposal.dto";
import { PROPOSAL_TYPE, type ProposalType } from "./proposal.model";
import { PROPOSAL_UI_TYPE, type ProposalUiType } from "./proposal.ui";

export const PROPOSAL_TYPE_DTO_TO_DOMAIN: Record<
  ProposalDtoType,
  ProposalType
> = {
  DRAFT: PROPOSAL_TYPE.draft,
  SKETCH: PROPOSAL_TYPE.sketch,
};

export const PROPOSAL_TYPE_DOMAIN_TO_DTO: Record<
  ProposalType,
  ProposalDtoType
> = {
  [PROPOSAL_TYPE.draft]: "DRAFT",
  [PROPOSAL_TYPE.sketch]: "SKETCH",
};

export const PROPOSAL_TYPE_DOMAIN_TO_UI: Record<ProposalType, ProposalUiType> =
  {
    DRAFT: PROPOSAL_UI_TYPE.draft,
    SKETCH: PROPOSAL_UI_TYPE.sketch,
  };

export const PROPOSAL_TYPE_UI_TO_DOMAIN: Record<ProposalUiType, ProposalType> =
  {
    [PROPOSAL_UI_TYPE.draft]: "DRAFT",
    [PROPOSAL_UI_TYPE.sketch]: "SKETCH",
  };
