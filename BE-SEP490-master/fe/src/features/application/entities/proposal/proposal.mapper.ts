import {
  type ProposalTableDto,
  type ProposalTableDtoResponse,
  type ProposalDetailDto,
  type ProposalDetailDtoResponse,
  type ProposalExportDto,
} from "./proposal.dto";
import {
  PROPOSAL_TYPE,
  type ProposalTableDomain,
  type ProposalDetailDomain,
  type ProposalTableResponseDomain,
  type ProposalDetailResponseDomain,
} from "./proposal.model";
import { type ProposalTableUi, type ProposalDetailUi } from "./proposal.ui";
import { formatDateISOToVN, assertMapped } from "@/utils";
import {
  PROPOSAL_TYPE_DOMAIN_TO_UI,
  PROPOSAL_TYPE_DTO_TO_DOMAIN,
} from "./proposal.type.map";
import { type ProposalExportDomain } from "./proposal.export";
import {
  mapApplicationDtoToDomain,
  mapApplicationDomainToUi,
} from "../application";
import { mapDraftDetailResponseDtoToDomain } from "@/entities/draft";
import { mapSketchDetailResponseDtoToDomain } from "@/entities/sketch";

function resolveProposalType(
  dto: Pick<ProposalTableDto, "proposalType" | "draftId" | "technicalSketchId">,
) {
  if (dto.proposalType) {
    return assertMapped(
      PROPOSAL_TYPE_DTO_TO_DOMAIN[dto.proposalType],
      `Unknown proposal type from DTO: ${dto.proposalType}`,
    );
  }

  if (dto.draftId) {
    return PROPOSAL_TYPE.draft;
  }

  if (dto.technicalSketchId) {
    return PROPOSAL_TYPE.sketch;
  }

  throw new Error("Unable to resolve proposal type from DTO");
}

/* DTO -> Domain */
export function mapProposalTableDtoToDomain(
  dto: ProposalTableDto,
): ProposalTableDomain {
  const application = mapApplicationDtoToDomain(dto.application);
  const type = resolveProposalType(dto);

  return {
    id: dto.id,
    title: application.title,
    description: dto.proposalDescription,
    creator: application.createdBy.fullName,
    createdAt: application.createdAt,
    type,
    draftId: dto.draftId ?? undefined,
    technicalSketchId: dto.technicalSketchId ?? undefined,
    application,
  };
}

export function mapProposalDetailDtoToDomain(
  dto: ProposalDetailDto,
): ProposalDetailDomain {
  const application = mapApplicationDtoToDomain(dto.application);
  const type = resolveProposalType(dto);

  return {
    id: dto.id,
    title: application.title,
    description: dto.proposalDescription,
    creator: application.createdBy.fullName,
    createdAt: application.createdAt,
    type,
    draftId: dto.draftId ?? undefined,
    technicalSketchId: dto.technicalSketchId ?? undefined,
    application,
  };
}

export function mapProposalTableDtoResponseToDomain(
  dto: ProposalTableDtoResponse,
): ProposalTableResponseDomain {
  return {
    proposalList: dto.proposalList.map(mapProposalTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapProposalDetailDtoResponseToDomain(
  dto: ProposalDetailDtoResponse,
): ProposalDetailResponseDomain {
  return {
    proposal: mapProposalDetailDtoToDomain(dto.proposal),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    draft: dto.draft ? mapDraftDetailResponseDtoToDomain(dto.draft) : null,
    sketch: dto.sketch ? mapSketchDetailResponseDtoToDomain(dto.sketch) : null,
    perms: dto.perms,
  };
}

/* Domain -> UI */
export function mapProposalTableDomainToUi(
  proposal: ProposalTableDomain,
): ProposalTableUi {
  const type = assertMapped(
    PROPOSAL_TYPE_DOMAIN_TO_UI[proposal.type],
    `Unknown proposal domain type: ${proposal.type}`,
  );

  const application = mapApplicationDomainToUi(proposal.application);

  return {
    id: proposal.id,
    title: proposal.title,
    createdAt: formatDateISOToVN(proposal.createdAt),
    fullName: proposal.creator,
    type,
    description: proposal.description,
    approvalStep: application.approvalStep,
    draftId: proposal.draftId,
    technicalSketchId: proposal.technicalSketchId,
    application,
  };
}

export function mapProposalDetailDomainToUi(
  proposal: ProposalDetailDomain,
): ProposalDetailUi {
  const type = assertMapped(
    PROPOSAL_TYPE_DOMAIN_TO_UI[proposal.type],
    `Unknown proposal domain type: ${proposal.type}`,
  );

  return {
    id: proposal.id,
    title: proposal.title,
    createdAt: formatDateISOToVN(proposal.createdAt),
    fullName: proposal.creator,
    type,
    description: proposal.description,
    draftId: proposal.draftId,
    technicalSketchId: proposal.technicalSketchId,
    application: mapApplicationDomainToUi(proposal.application),
  };
}

/* DTO -> Domain (Export) */
export function mapProposalExportDtoToDomain(
  dto: ProposalExportDto,
): ProposalExportDomain {
  const application = mapApplicationDtoToDomain(dto.application);

  return {
    id: dto.id,
    title: application.title,
    creator: application.createdBy.fullName,
    createdAt: application.createdAt,
  };
}
