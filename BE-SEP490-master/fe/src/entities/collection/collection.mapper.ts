import { formatDateISOToVN } from "@/utils";
import {
  mapDraftTableDtoToDomain,
  mapDraftTableDomainToUi,
} from "@/entities/draft";
import {
  type CollectionBulkCreateDto,
  type CollectionCreateDto,
  type CollectionCreateContextDtoResponse,
  type CollectionDetailDto,
  type CollectionDetailDtoResponse,
  type CollectionExportDto,
  type CollectionTableDto,
  type CollectionTableDtoResponse,
  type CollectionUpdateContextDtoResponse,
  type CollectionUpdateDto,
} from "./collection.dto";
import { type CollectionExportDomain } from "./collection.export";
import {
  type CollectionFormData,
  type CollectionFormSavedData,
} from "./collection.form";
import { type CollectionImportFileRow } from "./collection.import";
import {
  type CollectionCreateContextDomain,
  type CollectionDetailDomain,
  type CollectionDetailResponseDomain,
  type CollectionPlan,
  type CollectionTableDomain,
  type CollectionTableResponseDomain,
} from "./collection.model";
import { type CollectionRow } from "./collection.row";
import {
  type CollectionDetailResponseUi,
  type CollectionDetailUi,
  type CollectionTableResponseUi,
  type CollectionTableUi,
} from "./collection.ui";

function mapPlanFromDto(
  planId: string | null,
  planName: string | null,
): CollectionPlan {
  return { planId: planId ?? "", planName: planName ?? "" };
}

export function mapCollectionTableDtoToDomain(
  dto: CollectionTableDto,
): CollectionTableDomain {
  return {
    id: dto.id,
    name: dto.drawingName,
    code: dto.drawingCode,
    createAt: dto.createAt,
    updateAt: dto.updateAt,
    createBy: {
      userId: dto.createBy?.userID ?? "",
      fullName: dto.createBy?.fullName ?? "",
    },
    plan: mapPlanFromDto(dto.planId, dto.planName),
    drafts: dto.drafts?.map(mapDraftTableDtoToDomain) ?? [],
  };
}

export function mapCollectionDetailDtoToDomain(
  dto: CollectionDetailDto,
): CollectionDetailDomain {
  return {
    id: dto.id,
    name: dto.drawingName,
    code: dto.drawingCode,
    createAt: dto.createAt,
    updateAt: dto.updateAt,
    createBy: {
      userId: dto.createBy?.userID ?? "",
      fullName: dto.createBy?.fullName ?? "",
    },
    plan: mapPlanFromDto(dto.planId, dto.planName),
    drafts: dto.drafts?.map(mapDraftTableDtoToDomain) ?? [],
  };
}

export function mapCollectionTableResponseDtoToDomain(
  dto: CollectionTableDtoResponse,
): CollectionTableResponseDomain {
  return {
    collectionList: dto.drawingList.map(mapCollectionTableDtoToDomain),
    perms: {
      canViewCollectionDetail: dto.perms.canViewDrawingDetail,
      canCreateCollection: dto.perms.canCreateDrawing,
    },
  };
}

export function mapCollectionDetailResponseDtoToDomain(
  dto: CollectionDetailDtoResponse,
): CollectionDetailResponseDomain {
  const perms = dto.perms as {
    canUpdateDrawing: boolean;
    canCreateDrawing?: boolean;
    canViewDraftDetail?: boolean;
    canCreateDraft: boolean;
  };

  return {
    collection: mapCollectionDetailDtoToDomain(dto.drawing),
    perms: {
      canUpdateCollection: perms.canUpdateDrawing,
      canCreateCollection: perms.canCreateDrawing ?? false,
      canViewDraftDetail: perms.canViewDraftDetail ?? false,
      canCreateDraft: perms.canCreateDraft,
    },
  };
}

export function mapCollectionCreateContextDtoToDomain(
  dto: CollectionCreateContextDtoResponse,
): CollectionCreateContextDomain {
  return {
    designPlans: (dto.designPlans ?? []).map((plan) => ({
      planId: plan.planId,
      planName: plan.planName,
    })),
  };
}

export function mapCollectionUpdateContextDtoToDomain(
  dto: CollectionUpdateContextDtoResponse,
): CollectionDetailDomain {
  return mapCollectionDetailDtoToDomain(dto.drawing);
}

export function mapCollectionTableDomainToUi(
  collection: CollectionTableDomain,
): CollectionTableUi {
  return {
    id: collection.id,
    name: collection.name,
    code: collection.code,
    createAt: formatDateISOToVN(collection.createAt),
    updateAt: formatDateISOToVN(collection.updateAt),
    createBy: {
      userId: collection.createBy.userId,
      fullName: collection.createBy.fullName,
    },
    createByName: collection.createBy.fullName,
    plan: collection.plan,
  };
}

export function mapCollectionDetailDomainToUi(
  collection: CollectionDetailDomain,
): CollectionDetailUi {
  return {
    id: collection.id,
    name: collection.name,
    code: collection.code,
    createAt: formatDateISOToVN(collection.createAt),
    updateAt: formatDateISOToVN(collection.updateAt),
    createBy: {
      userId: collection.createBy.userId,
      fullName: collection.createBy.fullName,
    },
    createByName: collection.createBy.fullName,
    plan: collection.plan,
    drafts: collection.drafts.map(mapDraftTableDomainToUi),
  };
}

export function mapCollectionTableResponseDomainToUi(
  response: CollectionTableResponseDomain,
): CollectionTableResponseUi {
  return {
    collectionList: response.collectionList.map(mapCollectionTableDomainToUi),
    perms: response.perms,
  };
}

export function mapCollectionDetailResponseDomainToUi(
  response: CollectionDetailResponseDomain,
): CollectionDetailResponseUi {
  return {
    collection: mapCollectionDetailDomainToUi(response.collection),
    perms: response.perms,
  };
}

export function mapCollectionDomainToForm(
  collection: CollectionDetailDomain,
): CollectionFormData {
  return {
    planId: collection.plan.planId,
    name: collection.name,
    code: collection.code,
  };
}

export function mapCollectionFormToCreateDto(
  data: CollectionFormData,
): CollectionCreateDto {
  return {
    planId: data.planId,
    drawingName: data.name,
    drawingCode: data.code,
  };
}

export function mapCollectionFormToUpdateDto(
  data: CollectionFormData,
): CollectionUpdateDto {
  return {
    drawingName: data.name,
    drawingCode: data.code,
  };
}

export function mapCollectionExportDtoToDomain(
  dto: CollectionExportDto,
): CollectionExportDomain {
  return {
    id: dto.id,
    name: dto.drawingName,
  };
}

export function mapCollectionRowToBulkCreateDto(
  row: CollectionRow,
): CollectionBulkCreateDto {
  return {
    planId: row.planId,
    drawingName: row.name,
    drawingCode: row.code,
  };
}

export function mapCollectionImportFileRowToRow(
  row: CollectionImportFileRow,
): CollectionRow {
  return {
    planId: "",
    ...row,
  };
}

export function mapCollectionFormToSavedData(
  form: CollectionFormData,
): CollectionFormSavedData {
  return { planId: form.planId, name: form.name, code: form.code };
}

export function mapCollectionSavedFormToData(
  saved: CollectionFormSavedData,
): CollectionFormData {
  return { planId: saved.planId, name: saved.name, code: saved.code };
}
