import { APP_CONFIG } from "@/data/config/app.config";
import { formatDateISOToVN, roundTo } from "@/utils";
import { mapApprovalDtoToDomain } from "../approval";
import {
  type SketchTableDto,
  type SketchDetailDto,
  type SketchTablePerms,
  type SketchDetailPerms,
  type SketchCreateContextDtoResponse,
  type SketchUpdateContextDtoResponse,
  type SketchTableDtoResponse,
  type SketchDetailDtoResponse,
  type SketchBulkCreateDto,
  type SketchCreateDto,
  type SketchExportDto,
  type SketchUpdateDto,
} from "./sketch.dto";
import {
  type SketchDetailDomain,
  type SketchDetailPermsDomain,
  type SketchDetailResponseDomain,
  type SketchTableDomain,
  type SketchTablePermsDomain,
  type SketchTableResponseDomain,
  type SketchCreateContextDomain,
  type SketchUpdateContextDomain,
} from "./sketch.model";
import {
  type SketchTableUi,
  type SketchDetailUi,
  type SketchTableResponseUi,
  type SketchDetailResponseUi,
} from "./sketch.ui";
import {
  SKETCH_STATUS_DOMAIN_TO_UI,
  SKETCH_STATUS_DTO_TO_DOMAIN,
} from "./sketch.status.map";
import { assertMapped } from "@/utils";
import {
  DEFAULT_SKETCH_FORM,
  type SketchFormData,
  type SketchFormSavedData,
} from "./sketch.form";
import { type SketchExportDomain } from "./sketch.export";
import { type SketchImportFileRow } from "./sketch.import";
import { type SketchRow } from "./sketch.row";

/* DTO -> Domain */
export function mapSketchTableDtoToDomain(
  dto: SketchTableDto,
): SketchTableDomain {
  const status = assertMapped(
    SKETCH_STATUS_DTO_TO_DOMAIN[dto.sketchStatus],
    `Unknown sketch status from DTO: ${dto.sketchStatus}`,
  );

  return {
    id: dto.id,
    name: dto.technicalSketchName,
    type: dto.technicalSketchType,
    draftId: dto.draftId,
    proposalId: dto.proposalId,
    isRecordCreated: dto.recordCreated,
    status,
    versionNo: dto.versionNo,
    imageUrl: dto.imageUrl,
    createAt: dto.createAt,
    updateAt: dto.updateAt,
    createBy: {
      userId: dto.createBy?.userID ?? "",
      fullName: dto.createBy?.fullName ?? "",
    },
    draftName: dto.draftName ?? "",
    qualify: dto.qualify ?? "",
    note: dto.note ?? "",
    fabrics: (dto.fabricTechnicalSketches ?? []).map((fabric) => ({
      id: fabric.fabricCategoryId,
      name: fabric.fabricCategoryName ?? "",
      code: fabric.fabricCategoryCode ?? "",
      material: fabric.material ?? "",
      quantity: fabric.quantity ?? 0,
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
    approvals: (dto.approval ?? [])
      .map(mapApprovalDtoToDomain)
      .sort((a, b) => a.stepNo - b.stepNo),
    redirectToProposalReview: dto.redirectToProposalReview,
  };
}

export function mapSketchDetailDtoToDomain(
  dto: SketchDetailDto,
): SketchDetailDomain {
  return mapSketchTableDtoToDomain(dto);
}

function mapSketchTablePermsDtoToDomain(
  perms: SketchTablePerms,
): SketchTablePermsDomain {
  return {
    canViewSketchDetail: perms.canViewTechnicalSketchDetail,
    canCreateSketch: perms.canCreateTechnicalSketch,
  };
}

function mapSketchDetailPermsDtoToDomain(
  perms: SketchDetailPerms,
): SketchDetailPermsDomain {
  const detailPerms = perms as {
    canUpdateTechnicalSketch: boolean;
    canCreateTechnicalSketch: boolean;
    canViewFabricDetail?: boolean;
  };

  return {
    canUpdateSketch: detailPerms.canUpdateTechnicalSketch,
    canCreateSketch: detailPerms.canCreateTechnicalSketch,
    canViewFabricDetail: detailPerms.canViewFabricDetail ?? false,
  };
}

export function mapSketchTableResponseDtoToDomain(
  dto: SketchTableDtoResponse,
): SketchTableResponseDomain {
  return {
    sketchList: dto.technicalSketchList.map(mapSketchTableDtoToDomain),
    perms: mapSketchTablePermsDtoToDomain(dto.perms),
  };
}

export function mapSketchDetailResponseDtoToDomain(
  dto: SketchDetailDtoResponse,
): SketchDetailResponseDomain {
  return {
    sketch: mapSketchDetailDtoToDomain(dto.technicalSketch),
    perms: mapSketchDetailPermsDtoToDomain(dto.perms),
  };
}

/* Domain -> UI */
export function mapSketchTableDomainToUi(
  sketch: SketchTableDomain,
): SketchTableUi {
  const status = assertMapped(
    SKETCH_STATUS_DOMAIN_TO_UI[sketch.status],
    `Unknown sketch domain status: ${sketch.status}`,
  );

  return {
    id: sketch.id,
    name: sketch.name,
    type: sketch.type,
    proposalId: sketch.proposalId,
    isRecordCreated: sketch.isRecordCreated,
    status,
    versionNo: sketch.versionNo,
    imageUrl: sketch.imageUrl,
    createAt: formatDateISOToVN(sketch.createAt),
    updateAt: formatDateISOToVN(sketch.updateAt),
    createBy: {
      userId: sketch.createBy.userId,
      fullName: sketch.createBy.fullName,
    },
    createByName: sketch.createBy.fullName,
    draftName: sketch.draftName,
    qualify: sketch.qualify,
    note: sketch.note,
    fabrics: sketch.fabrics.map((fabric) => ({
      id: fabric.id,
      name: fabric.name,
      code: fabric.code,
      material: fabric.material,
      quantity: roundTo(
        fabric.quantity,
        APP_CONFIG.ui.fabric.quantityDecimalPlaces,
      ),
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
  };
}

export function mapSketchDetailDomainToUi(
  sketch: SketchDetailDomain,
): SketchDetailUi {
  return mapSketchTableDomainToUi(sketch);
}

export function mapSketchTableResponseDomainToUi(
  response: SketchTableResponseDomain,
): SketchTableResponseUi {
  return {
    sketchList: response.sketchList.map(mapSketchTableDomainToUi),
    perms: response.perms,
  };
}

export function mapSketchDetailResponseDomainToUi(
  response: SketchDetailResponseDomain,
): SketchDetailResponseUi {
  return {
    sketch: mapSketchDetailDomainToUi(response.sketch),
    perms: response.perms,
  };
}

/* Domain -> FormData */
export function mapSketchDomainToForm(
  sketch: SketchDetailDomain,
): SketchFormData {
  return {
    name: sketch.name,
    type: sketch.type,
    qualify: sketch.qualify,
    note: sketch.note,
    draftId: sketch.draftId,
    fabrics: sketch.fabrics.map((fabric) => ({
      fabricCategoryId: fabric.id,
      quantity: String(fabric.quantity),
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
  };
}

export function mapSketchCreateContextDtoToDomain(
  dto: SketchCreateContextDtoResponse,
): SketchCreateContextDomain {
  return {
    drafts: (dto.draftList ?? []).map((draft) => ({
      id:
        (
          draft as {
            draftID?: string;
            draftId?: string;
            id?: string;
          }
        ).draftID ??
        (
          draft as {
            draftID?: string;
            draftId?: string;
            id?: string;
          }
        ).draftId ??
        (
          draft as {
            draftID?: string;
            draftId?: string;
            id?: string;
          }
        ).id ??
        "",
      name: draft.draftName,
    })),
    fabrics: (dto.fabricList ?? []).map((fabric) => ({
      id: fabric.id,
      name: fabric.fabricCategoryName,
    })),
  };
}

export function mapSketchUpdateContextDtoToDomain(
  dto: SketchUpdateContextDtoResponse,
): SketchUpdateContextDomain {
  return {
    sketch: mapSketchDetailDtoToDomain(dto.sketch),
    fabrics: (dto.fabricList ?? []).map((fabric) => ({
      id: fabric.id,
      name: fabric.fabricCategoryName,
    })),
  };
}

/* FormData -> DTO */
export function mapSketchFormToCreateDto(
  data: SketchFormData,
): SketchCreateDto {
  return {
    technicalSketchName: data.name,
    technicalSketchType: data.type,
    qualify: data.qualify,
    note: data.note,
    draftId: data.draftId,
    fabrics: data.fabrics.map((fabric) => ({
      fabricCategoryId: fabric.fabricCategoryId,
      quantity: parseFloat(fabric.quantity) || 0,
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
  };
}

export function mapSketchFormToUpdateDto(
  data: SketchFormData,
): SketchUpdateDto {
  return {
    technicalSketchName: data.name,
    technicalSketchType: data.type,
    qualify: data.qualify,
    note: data.note,
    fabrics: data.fabrics.map((fabric) => ({
      fabricCategoryId: fabric.fabricCategoryId,
      quantity: parseFloat(fabric.quantity) || 0,
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
  };
}

/* Saved FormData -> FormData */
export function mapSketchSavedFormToData(savedData: SketchFormSavedData) {
  const legacyDraftId = (savedData as { draft?: string }).draft;

  return {
    name: savedData.name,
    type: savedData.type,
    qualify: savedData.qualify ?? DEFAULT_SKETCH_FORM.qualify,
    note: savedData.note,
    draftId: savedData.draftId ?? legacyDraftId ?? DEFAULT_SKETCH_FORM.draftId,
    fabrics: savedData.fabrics ?? DEFAULT_SKETCH_FORM.fabrics,
  };
}

/* FormData -> Saved FormData */
export function mapSketchFormToSavedData(
  form: SketchFormData,
): SketchFormSavedData {
  return {
    name: form.name,
    type: form.type,
    qualify: form.qualify,
    note: form.note,
    draftId: form.draftId,
    fabrics: form.fabrics,
  };
}

/* DTO -> Domain (Export) */
export function mapSketchExportDtoToDomain(
  dto: SketchExportDto,
): SketchExportDomain {
  return {
    id: dto.id,
    name: dto.technicalSketchName,
    type: dto.technicalSketchType,
    draftName: dto.draftName,
    qualify: dto.qualify,
    note: dto.note,
  };
}

export function mapSketchRowToBulkCreateDto(
  sketch: SketchRow,
): SketchBulkCreateDto {
  return {
    technicalSketchName: sketch.name,
    technicalSketchType: sketch.type,
    qualify: sketch.qualify,
    note: sketch.note,
    draftId: sketch.draftId,
    fabrics: sketch.fabrics.map((fabric) => ({
      fabricCategoryId: fabric.fabricCategoryId,
      quantity: parseFloat(fabric.quantity) || 0,
      unit: fabric.unit,
      qualify: fabric.qualify,
      note: fabric.note,
    })),
  };
}

export function mapSketchImportFileRowToRow(
  row: SketchImportFileRow,
): SketchRow {
  return {
    ...row,
    draftId: "",
    fabrics: [],
  };
}
