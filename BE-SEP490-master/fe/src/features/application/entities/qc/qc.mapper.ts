import {
  type QcTableDto,
  type QcDetailDto,
  type QcTableDtoResponse,
  type QcDetailDtoResponse,
  type QcUpdateContextDtoResponse,
  type QcCreateDto,
  type QcUpdateDto,
  type QcCreateContextDtoResponse,
} from "./qc.dto";
import {
  type QcBaseTableDomain,
  type QcBaseDetailDomain,
  type QcTableResponseDomain,
  type QcDetailResponseDomain,
  type QcCreateContextDomain,
  type QcUpdateContextDomain,
} from "./qc.model";
import { type QcBaseTableUi, type QcBaseDetailUi } from "./qc.ui";
import {
  type QcFormData,
  type QcItemFormData,
  type QcFormSavedData,
  DEFAULT_QC_FORM,
} from "./qc.form";
import { assertMapped, formatDateISOToVN } from "@/utils";
import {
  mapSoftItemDetailDomainToUi,
  mapSoftItemDtoToDetailDomain,
} from "@/entities/soft-item";
import {
  ITEM_CATEGORY_UI,
  type ItemCategory,
  type ItemCategoryDto,
  isItemMaterialCategory,
  ITEM_CATEGORY_DOMAIN_TO_DTO,
} from "@/entities/item";
import {
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  mapApplicationDtoToDomain,
  mapApplicationDomainToUi,
} from "../application";
import { type SoftGrnDetailDomain } from "../soft-grn";

const ITEM_CATEGORY_DTO_TO_DOMAIN: Record<ItemCategoryDto, ItemCategory> = {
  MATERIAL: "material",
  PRODUCT: "product",
  TEST_MATERIAL: "testMaterial",
  TEST_PRODUCT: "testProduct",
};

function mapCreatedBy(dto: QcTableDto) {
  return {
    id: dto.createdBy?.id ?? "",
    fullName: dto.createdBy?.fullName ?? "",
  };
}

function mapCreatedAt(dto: QcTableDto): string {
  return dto.createdAt ?? "";
}

export function mapQcCreateContextDtoToDomain(
  dto: QcCreateContextDtoResponse,
): QcCreateContextDomain {
  return {
    softGrns: (dto.softGrnList ?? []).map((softGrn) => ({
      id: softGrn.softGrnId,
      title: softGrn.softGrnTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[softGrn.softGrnStatus],
        `Unknown qc create-context soft-grn status: ${softGrn.softGrnStatus}`,
      ),
      qcCreated: softGrn.qcCreated,
      qcApproved: softGrn.qcApproved,
      roCreated: softGrn.roCreated,
      hardGrnCreated: softGrn.hardGrnCreated,
    })),
  };
}

/* DTO -> Domain */
export function mapQcTableDtoToDomain(dto: QcTableDto): QcBaseTableDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    softGrn: {
      id: dto.softGrn.softGrnId,
      title: dto.softGrn.softGrnTitle,
      record: {
        id: dto.softGrn.record.recordId,
        title: dto.softGrn.record.recordTitle,
        itemCategory:
          ITEM_CATEGORY_DTO_TO_DOMAIN[dto.softGrn.record.itemCategory],
        sketch: {
          id: dto.softGrn.record.sketch.sketchId,
          name: dto.softGrn.record.sketch.sketchName,
        },
        vendor: {
          id: dto.softGrn.record.vendor.vendorId,
          name: dto.softGrn.record.vendor.vendorName,
        },
      },
    },
    replacementOrder: {
      id: dto.replacementOrder.replacementOrderId,
      title: dto.replacementOrder.replacementOrderTitle,
    },
    hardGrn: { id: dto.hardGrn.hardGrnId, title: dto.hardGrn.hardGrnTitle },
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapQcDetailDtoToDomain(dto: QcDetailDto): QcBaseDetailDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    softGrn: {
      id: dto.softGrn.softGrnId,
      title: dto.softGrn.softGrnTitle,
      record: {
        id: dto.softGrn.record.recordId,
        title: dto.softGrn.record.recordTitle,
        itemCategory:
          ITEM_CATEGORY_DTO_TO_DOMAIN[dto.softGrn.record.itemCategory],
        sketch: {
          id: dto.softGrn.record.sketch.sketchId,
          name: dto.softGrn.record.sketch.sketchName,
        },
        vendor: {
          id: dto.softGrn.record.vendor.vendorId,
          name: dto.softGrn.record.vendor.vendorName,
        },
      },
    },
    replacementOrder: {
      id: dto.replacementOrder.replacementOrderId,
      title: dto.replacementOrder.replacementOrderTitle,
    },
    hardGrn: { id: dto.hardGrn.hardGrnId, title: dto.hardGrn.hardGrnTitle },
    items: (dto.items ?? []).map(mapSoftItemDtoToDetailDomain),
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapQcTableDtoResponseToDomain(
  dto: QcTableDtoResponse,
): QcTableResponseDomain {
  return {
    qcList: dto.qcList.map(mapQcTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapQcDetailDtoResponseToDomain(
  dto: QcDetailDtoResponse,
): QcDetailResponseDomain {
  return {
    qc: mapQcDetailDtoToDomain(dto.qc),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    perms: dto.perms,
  };
}

export function mapQcUpdateContextDtoToDomain(
  dto: QcUpdateContextDtoResponse,
): QcUpdateContextDomain {
  return {
    qc: mapQcDetailDtoToDomain(dto.qc),
  };
}

/* Domain -> UI */
export function mapQcBaseTableDomainToUi(
  domain: QcBaseTableDomain,
): QcBaseTableUi {
  const application = mapApplicationDomainToUi(domain.application);

  return {
    id: domain.id,
    title: domain.title,
    createdAt: formatDateISOToVN(domain.createdAt),
    createdBy: {
      id: domain.createdBy.id,
      fullName: domain.createdBy.fullName,
    },
    creatorName: domain.createdBy.fullName,
    softGrn: {
      id: domain.softGrn.id,
      title: domain.softGrn.title,
      record: {
        id: domain.softGrn.record.id,
        title: domain.softGrn.record.title,
        itemCategory: ITEM_CATEGORY_UI[domain.softGrn.record.itemCategory],
        sketch: domain.softGrn.record.sketch,
        vendor: domain.softGrn.record.vendor,
      },
    },
    replacementOrder: domain.replacementOrder,
    hardGrn: domain.hardGrn,
    status: application.status,
    approvalStep: application.approvalStep,
    application,
  };
}

export function mapQcBaseDetailDomainToUi(
  domain: QcBaseDetailDomain,
): QcBaseDetailUi {
  return {
    id: domain.id,
    title: domain.title,
    createdAt: formatDateISOToVN(domain.createdAt),
    createdBy: {
      id: domain.createdBy.id,
      fullName: domain.createdBy.fullName,
    },
    softGrn: {
      id: domain.softGrn.id,
      title: domain.softGrn.title,
      record: {
        id: domain.softGrn.record.id,
        title: domain.softGrn.record.title,
        itemCategory: ITEM_CATEGORY_UI[domain.softGrn.record.itemCategory],
        sketch: domain.softGrn.record.sketch,
        vendor: domain.softGrn.record.vendor,
      },
    },
    replacementOrder: domain.replacementOrder,
    hardGrn: domain.hardGrn,
    items: domain.items.map(mapSoftItemDetailDomainToUi),
    application: mapApplicationDomainToUi(domain.application),
  };
}

/** Kh�ng g?i "" cho UUID � Jackson backend s? 400 n?u nh?n chu?i r?ng thay v� b? field. */
function optionalUuidString(s: string | undefined): string | undefined {
  const t = s?.trim();
  return t ? t : undefined;
}

/* Form data -> Create DTO */
export function mapQcFormDataToCreateDto(data: QcFormData): QcCreateDto {
  return {
    title: data.title.trim(),
    softGrnId: data.softGrnId.trim(),
    items: data.items.map((item) => {
      const line: QcCreateDto["items"][number] = {
        code: item.code,
        name: item.name,
        skuCode: item.skuCode,
        importedQuantity: item.importedQuantity,
        passedQuantity: item.passedQuantity,
        failedQuantity: item.failedQuantity,
        unitPrice: 0,
        warehouseId: item.warehouseId,
        itemCategory: ITEM_CATEGORY_DOMAIN_TO_DTO[item.itemCategory],
        note: item.note ?? "",
      };
      const iid = optionalUuidString(item.itemId);
      if (iid) line.itemId = iid;
      const fcs = optionalUuidString(item.fabricCategorySketchId);
      if (fcs) line.fabricCategorySketchId = fcs;
      const sid = optionalUuidString(item.sketchId);
      if (sid) line.sketchId = sid;
      return line;
    }),
  };
}

export function mapQcFormDataToUpdateDto(data: QcFormData): QcUpdateDto {
  return {
    title: data.title.trim(),
    items: data.items.map((item) => {
      const line: QcUpdateDto["items"][number] = {
        code: item.code,
        name: item.name,
        skuCode: item.skuCode,
        importedQuantity: item.importedQuantity,
        passedQuantity: item.passedQuantity,
        failedQuantity: item.failedQuantity,
        unitPrice: 0,
        warehouseId: item.warehouseId,
        itemCategory: ITEM_CATEGORY_DOMAIN_TO_DTO[item.itemCategory],
        note: item.note ?? "",
      };
      const iid = optionalUuidString(item.itemId);
      if (iid) line.itemId = iid;
      const fcs = optionalUuidString(item.fabricCategorySketchId);
      if (fcs) line.fabricCategorySketchId = fcs;
      const sid = optionalUuidString(item.sketchId);
      if (sid) line.sketchId = sid;
      return line;
    }),
  };
}

export function mapQcDetailDomainToFormData(
  domain: QcBaseDetailDomain,
): QcFormData {
  return {
    title: domain.title,
    softGrnId: domain.softGrn.id,
    items: domain.items.map((item) => ({
      itemId: item.itemId,
      code: item.code,
      name: item.name,
      skuCode: item.skuCode,
      importedQuantity: item.importedQuantity,
      passedQuantity: item.passedQuantity,
      failedQuantity: item.failedQuantity,
      warehouseId: item.warehouseId,
      itemCategory: item.itemCategory,
      fabricCategorySketchId: item.fabricCategorySketch?.id,
      sketchId: item.sketch?.id,
      qualify: isItemMaterialCategory(item.itemCategory)
        ? item.fabricCategorySketch?.qualify
        : item.sketch?.qualify,
      note: item.note ?? "",
    })),
  };
}

export function mapSoftGrnDetailDomainToQcItems(
  detail: SoftGrnDetailDomain,
): QcItemFormData[] {
  return detail.items.map((item) => ({
    itemId: item.itemId,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    passedQuantity: item.importedQuantity,
    failedQuantity: 0,
    warehouseId: item.warehouseId,
    itemCategory: item.itemCategory,
    fabricCategorySketchId: item.fabricCategorySketch?.id,
    sketchId: item.sketch?.id,
    qualify: isItemMaterialCategory(item.itemCategory)
      ? item.fabricCategorySketch?.qualify
      : item.sketch?.qualify,
    note: item.note ?? "",
  }));
}

export function mapQcFormToSavedData(form: QcFormData): QcFormSavedData {
  return { title: form.title, softGrnId: form.softGrnId };
}

export function mapQcSavedFormToData(saved: QcFormSavedData): QcFormData {
  return { ...DEFAULT_QC_FORM, title: saved.title, softGrnId: saved.softGrnId };
}
