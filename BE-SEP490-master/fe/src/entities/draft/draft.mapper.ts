import { formatDateISOToVN } from "@/utils";
import {
  type DraftBulkCreateDto,
  type DraftCreateContextDtoResponse,
  type DraftCreateDto,
  type DraftDetailDto,
  type DraftDetailDtoResponse,
  type DraftExportDto,
  type DraftTableDto,
  type DraftTableDtoResponse,
  type DraftUpdateContextDtoResponse,
  type DraftUpdateDto,
} from "./draft.dto";
import { type DraftExportDomain } from "./draft.export";
import { type DraftFormData, type DraftFormSavedData } from "./draft.form";
import { type DraftImportFileRow } from "./draft.import";
import {
  type DraftTableDomain,
  type DraftDetailDomain,
  type DraftTableResponseDomain,
  type DraftDetailResponseDomain,
  type DraftCreateContextDomain,
} from "./draft.model";
import {
  DRAFT_STATUS_DOMAIN_TO_UI,
  DRAFT_STATUS_DTO_TO_DOMAIN,
} from "./draft.status.map";
import {
  type DraftDetailUi,
  type DraftTableUi,
  type DraftTableResponseUi,
  type DraftDetailResponseUi,
} from "./draft.ui";
import { type DraftRow } from "./draft.row";
import { assertMapped } from "@/utils";
import { mapSketchTableDtoToDomain, mapSketchTableDomainToUi } from "../sketch";
import { mapApprovalDtoToDomain } from "../approval";

/** DTO → Domain */
export function mapDraftTableDtoToDomain(dto: DraftTableDto): DraftTableDomain {
  const status = assertMapped(
    DRAFT_STATUS_DTO_TO_DOMAIN[dto.draftStatus],
    `Unknown draft status from DTO: ${dto.draftStatus}`,
  );
  const createdBy = dto.createBy as
    | { userID?: string; fullName?: string; userName?: string }
    | undefined;

  return {
    id: dto.id,
    name: dto.draftName,
    collectionId: dto.drawingId,
    collection: dto.drawingName,
    proposalId: dto.proposalId,
    version: dto.versionNo,
    status,
    imageUrl: dto.imageUrl,
    createAt: dto.createAt,
    updateAt: dto.updateAt,
    createBy: {
      userId: createdBy?.userID ?? "",
      fullName: createdBy?.fullName ?? createdBy?.userName ?? "",
    },
    sketches: (dto.technicalSketches ?? []).map(mapSketchTableDtoToDomain),
    approvals: (dto.approval ?? [])
      .map(mapApprovalDtoToDomain)
      .sort((a, b) => a.stepNo - b.stepNo),
    redirectToProposalReview: dto.redirectToProposalReview,
  };
}

export function mapDraftDetailDtoToDomain(
  dto: DraftDetailDto,
): DraftDetailDomain {
  return {
    ...mapDraftTableDtoToDomain(dto),
    description: dto.draftDescription,
  };
}

export function mapDraftTableResponseDtoToDomain(
  dto: DraftTableDtoResponse,
): DraftTableResponseDomain {
  return {
    draftList: dto.draftList.map(mapDraftTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapDraftDetailResponseDtoToDomain(
  dto: DraftDetailDtoResponse,
): DraftDetailResponseDomain {
  const perms = dto.perms as {
    canUpdateDraft: boolean;
    canCreateDraft?: boolean;
    canViewTechnicalSketchDetail?: boolean;
    canCreateTechnicalSketch: boolean;
  };

  return {
    draft: mapDraftDetailDtoToDomain(dto.draft),
    perms: {
      canUpdateDraft: perms.canUpdateDraft,
      canCreateDraft: perms.canCreateDraft ?? false,
      canViewSketchDetail: perms.canViewTechnicalSketchDetail ?? false,
      canCreateTechnicalSketch: perms.canCreateTechnicalSketch,
    },
  };
}

/* Domain → UI */
export function mapDraftTableDomainToUi(draft: DraftTableDomain): DraftTableUi {
  const status = assertMapped(
    DRAFT_STATUS_DOMAIN_TO_UI[draft.status],
    `Unknown draft domain status: ${draft.status}`,
  );

  return {
    id: draft.id,
    name: draft.name,
    collection: draft.collection,
    proposalId: draft.proposalId,
    version: draft.version,
    status,
    imageUrl: draft.imageUrl,
    createAt: formatDateISOToVN(draft.createAt),
    updateAt: formatDateISOToVN(draft.updateAt),
    createBy: {
      userId: draft.createBy.userId,
      fullName: draft.createBy.fullName,
    },
    createByName: draft.createBy.fullName,
    sketches: draft.sketches.map(mapSketchTableDomainToUi),
  };
}

export function mapDraftDetailDomainToUi(
  draft: DraftDetailDomain,
): DraftDetailUi {
  return {
    ...mapDraftTableDomainToUi(draft),
    description: draft.description,
  };
}

export function mapDraftTableResponseDomainToUi(
  response: DraftTableResponseDomain,
): DraftTableResponseUi {
  return {
    draftList: response.draftList.map(mapDraftTableDomainToUi),
    perms: response.perms,
  };
}

export function mapDraftDetailResponseDomainToUi(
  response: DraftDetailResponseDomain,
): DraftDetailResponseUi {
  return {
    draft: mapDraftDetailDomainToUi(response.draft),
    perms: response.perms,
  };
}

/* Domain → FormData */
export function mapDraftDomainToForm(draft: DraftDetailDomain): DraftFormData {
  return {
    collectionId: draft.collectionId,
    name: draft.name,
    description: draft.description,
  };
}

/* FormData → DTO */
export function mapDraftCreateContextDtoToDomain(
  dto: DraftCreateContextDtoResponse,
): DraftCreateContextDomain {
  return {
    collections: (dto.drawingList ?? []).map((drawing) => ({
      id:
        (
          drawing as {
            drawingID?: string;
            drawingId?: string;
            id?: string;
          }
        ).drawingID ??
        (
          drawing as {
            drawingID?: string;
            drawingId?: string;
            id?: string;
          }
        ).drawingId ??
        (
          drawing as {
            drawingID?: string;
            drawingId?: string;
            id?: string;
          }
        ).id ??
        "",
      name: drawing.drawingName,
    })),
  };
}

export function mapDraftUpdateContextDtoToDomain(
  dto: DraftUpdateContextDtoResponse,
): DraftDetailDomain {
  return mapDraftDetailDtoToDomain(dto.draft);
}

export function mapDraftFormToCreateDto(data: DraftFormData): DraftCreateDto {
  return {
    drawingId: data.collectionId,
    draftName: data.name,
    draftDescription: data.description,
  };
}

export function mapDraftFormToUpdateDto(data: DraftFormData): DraftUpdateDto {
  return {
    draftName: data.name,
    draftDescription: data.description,
  };
}

/* Saved FormData -> FormData */
export function mapDraftSavedFormToData(
  savedData: DraftFormSavedData,
): DraftFormData {
  return {
    collectionId: savedData.collectionId,
    name: savedData.name,
    description: savedData.description,
  };
}

/* FormData -> Saved FormData */
export function mapDraftFormToSavedData(
  form: DraftFormData,
): DraftFormSavedData {
  return {
    collectionId: form.collectionId,
    name: form.name,
    description: form.description,
  };
}

/* DTO → Domain (Export) */
export function mapDraftExportDtoToDomain(
  dto: DraftExportDto,
): DraftExportDomain {
  const domainStatus = assertMapped(
    DRAFT_STATUS_DTO_TO_DOMAIN[dto.draftStatus],
    `Unknown draft export status: ${dto.draftStatus}`,
  );

  const uiStatus = assertMapped(
    DRAFT_STATUS_DOMAIN_TO_UI[domainStatus],
    `Missing UI mapping for status: ${domainStatus}`,
  );

  return {
    id: dto.id,
    name: dto.draftName,
    collection: dto.drawingName,
    status: uiStatus,
    description: dto.draftDescription,
    version: dto.versionNo,
  };
}

export function mapDraftRowToBulkCreateDto(
  draft: DraftRow,
): DraftBulkCreateDto {
  return {
    drawingId: draft.collectionId,
    draftName: draft.name,
    draftDescription: draft.description,
  };
}

export function mapDraftImportFileRowToRow(row: DraftImportFileRow): DraftRow {
  return {
    ...row,
  };
}
