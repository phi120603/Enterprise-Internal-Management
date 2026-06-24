import {
  type OutboundNoteTableDto,
  type OutboundNoteDetailDto,
  type OutboundNoteTableDtoResponse,
  type OutboundNoteDetailDtoResponse,
  type OutboundNoteCreateDto,
  type OutboundNoteUpdateContextDtoResponse,
  type OutboundNoteUpdateDto,
} from "./outbound-note.dto";
import {
  type OutboundNoteBaseTableDomain,
  type OutboundNoteBaseDetailDomain,
  type OutboundNoteCreateContextDomain,
  type OutboundNoteHardGrnDomain,
  type OutboundNoteQcDomain,
  type OutboundNoteTableResponseDomain,
  type OutboundNoteDetailResponseDomain,
  type OutboundNoteUpdateContextDomain,
} from "./outbound-note.model";
import {
  type OutboundNoteBaseTableUi,
  type OutboundNoteBaseDetailUi,
} from "./outbound-note.ui";
import {
  type OutboundNoteFormData,
  type OutboundNoteFormSavedData,
} from "./outbound-note.form";
import { assertMapped, formatDateISOToVN } from "@/utils";
import {
  mapItemOutboundDtoToDomain,
  mapItemOutboundDomainToUi,
} from "@/entities/item-outbound";
import {
  mapItemTableDtoToDomain,
  ITEM_CATEGORY_UI,
  ITEM_CATEGORY_DTO_TO_DOMAIN,
  ITEM_CATEGORY_DOMAIN_TO_DTO,
  type ItemCategoryDto,
} from "@/entities/item";
import {
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  mapApplicationDtoToDomain,
  mapApplicationDomainToUi,
} from "../application";
import {
  mapSketchDetailDtoToDomain,
  mapSketchDetailResponseDtoToDomain,
} from "@/entities/sketch";
import { type OutboundNoteCreateContextDtoResponse } from "./outbound-note.dto";
import { mapHardGrnDetailDtoToDomain } from "../hard-grn";
import { mapQcDetailDtoToDomain } from "../qc";

function mapCreatedBy(dto: OutboundNoteTableDto) {
  return {
    id: dto.createdBy?.userId ?? "",
    fullName: dto.createdBy?.fullName ?? "",
  };
}

function mapCreatedAt(dto: OutboundNoteTableDto): string {
  return dto.createdAt ?? "";
}

function mapHardGrnDto(
  hardGrn: OutboundNoteTableDto["hardGrn"],
): OutboundNoteHardGrnDomain | undefined {
  if (!hardGrn) return undefined;

  return {
    id: hardGrn.hardGrnId,
    title: hardGrn.hardGrnTitle,
    qc: hardGrn.qc
      ? {
          id: hardGrn.qc.qcId,
          title: hardGrn.qc.qcTitle,
          softGrn: {
            id: hardGrn.qc.softGrn.softGrnId,
            title: hardGrn.qc.softGrn.softGrnTitle,
            record: {
              id: hardGrn.qc.softGrn.record.recordId,
              title: hardGrn.qc.softGrn.record.recordTitle,
              itemCategory:
                ITEM_CATEGORY_DTO_TO_DOMAIN[
                  hardGrn.qc.softGrn.record.itemCategory
                ],
              sketch: {
                id: hardGrn.qc.softGrn.record.sketch.sketchId,
                name: hardGrn.qc.softGrn.record.sketch.sketchName,
              },
              vendor: {
                id: hardGrn.qc.softGrn.record.vendor.vendorId,
                name: hardGrn.qc.softGrn.record.vendor.vendorName,
              },
            },
          },
        }
      : {
          id: "",
          title: "",
          softGrn: {
            id: "",
            title: "",
            record: {
              id: "",
              title: "",
              itemCategory: "product",
              sketch: { id: "", name: "" },
              vendor: { id: "", name: "" },
            },
          },
        },
  };
}

function mapQcDto(
  qc: OutboundNoteTableDto["qc"],
): OutboundNoteQcDomain | undefined {
  if (!qc) return undefined;

  return {
    id: qc.qcId,
    title: qc.qcTitle,
    softGrn: {
      id: qc.softGrn.softGrnId,
      title: qc.softGrn.softGrnTitle,
      record: {
        id: qc.softGrn.record.recordId,
        title: qc.softGrn.record.recordTitle,
        itemCategory:
          ITEM_CATEGORY_DTO_TO_DOMAIN[qc.softGrn.record.itemCategory],
        sketch: {
          id: qc.softGrn.record.sketch.sketchId,
          name: qc.softGrn.record.sketch.sketchName,
        },
        vendor: {
          id: qc.softGrn.record.vendor.vendorId,
          name: qc.softGrn.record.vendor.vendorName,
        },
      },
    },
  };
}

/* DTO -> Domain */
export function mapOutboundNoteTableDtoToDomain(
  dto: OutboundNoteTableDto,
): OutboundNoteBaseTableDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    hardGrn: mapHardGrnDto(dto.hardGrn),
    qc: mapQcDto(dto.qc),
    note: dto.note ?? "",
    itemCategory: ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapOutboundNoteDetailDtoToDomain(
  dto: OutboundNoteDetailDto,
): OutboundNoteBaseDetailDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    hardGrn: mapHardGrnDto(dto.hardGrn),
    qc: mapQcDto(dto.qc),
    note: dto.note ?? "",
    itemCategory: ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
    items: (dto.items ?? []).map(mapItemOutboundDtoToDomain),
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapOutboundNoteTableDtoResponseToDomain(
  dto: OutboundNoteTableDtoResponse,
): OutboundNoteTableResponseDomain {
  return {
    outboundNoteList: dto.outboundNoteList.map(mapOutboundNoteTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapOutboundNoteDetailDtoResponseToDomain(
  dto: OutboundNoteDetailDtoResponse,
): OutboundNoteDetailResponseDomain {
  const sketchResponse = dto.sketch
    ? mapSketchDetailResponseDtoToDomain(dto.sketch)
    : null;

  return {
    outboundNote: mapOutboundNoteDetailDtoToDomain(dto.outboundNote),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    sketch: sketchResponse?.sketch ?? null,
    sketchPerms: sketchResponse?.perms ?? null,
    perms: dto.perms,
  };
}

export function mapOutboundNoteUpdateContextDtoToDomain(
  dto: OutboundNoteUpdateContextDtoResponse,
): OutboundNoteUpdateContextDomain {
  return {
    outboundNote: mapOutboundNoteDetailDtoToDomain(dto.outboundNote),
    hardGrn: dto.hardGrn ? mapHardGrnDetailDtoToDomain(dto.hardGrn) : null,
    qc: dto.qc ? mapQcDetailDtoToDomain(dto.qc) : null,
    sketch: dto.sketch ? mapSketchDetailDtoToDomain(dto.sketch) : null,
    products: (dto.productList ?? []).map(mapItemTableDtoToDomain),
    sampleProducts: (dto.sampleProductList ?? []).map(mapItemTableDtoToDomain),
    materials: (dto.materialList ?? []).map(mapItemTableDtoToDomain),
    sampleMaterials: (dto.sampleMaterialList ?? []).map(
      mapItemTableDtoToDomain,
    ),
  };
}

/* Domain -> UI */
export function mapOutboundNoteBaseTableDomainToUi(
  domain: OutboundNoteBaseTableDomain,
): OutboundNoteBaseTableUi {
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
    hardGrn: domain.hardGrn
      ? {
          id: domain.hardGrn.id,
          title: domain.hardGrn.title,
          qc: {
            id: domain.hardGrn.qc.id,
            title: domain.hardGrn.qc.title,
            softGrn: {
              id: domain.hardGrn.qc.softGrn.id,
              title: domain.hardGrn.qc.softGrn.title,
              record: {
                id: domain.hardGrn.qc.softGrn.record.id,
                title: domain.hardGrn.qc.softGrn.record.title,
                itemCategory:
                  ITEM_CATEGORY_UI[
                    domain.hardGrn.qc.softGrn.record.itemCategory
                  ],
                sketch: domain.hardGrn.qc.softGrn.record.sketch,
                vendor: domain.hardGrn.qc.softGrn.record.vendor,
              },
            },
          },
        }
      : undefined,
    qc: domain.qc
      ? {
          id: domain.qc.id,
          title: domain.qc.title,
          softGrn: {
            id: domain.qc.softGrn.id,
            title: domain.qc.softGrn.title,
            record: {
              id: domain.qc.softGrn.record.id,
              title: domain.qc.softGrn.record.title,
              itemCategory:
                ITEM_CATEGORY_UI[domain.qc.softGrn.record.itemCategory],
              sketch: domain.qc.softGrn.record.sketch,
              vendor: domain.qc.softGrn.record.vendor,
            },
          },
        }
      : undefined,
    note: domain.note,
    itemCategory: ITEM_CATEGORY_UI[domain.itemCategory],
    status: application.status,
    approvalStep: application.approvalStep,
    application,
  };
}

export function mapOutboundNoteBaseDetailDomainToUi(
  domain: OutboundNoteBaseDetailDomain,
): OutboundNoteBaseDetailUi {
  return {
    id: domain.id,
    title: domain.title,
    createdAt: formatDateISOToVN(domain.createdAt),
    createdBy: {
      id: domain.createdBy.id,
      fullName: domain.createdBy.fullName,
    },
    hardGrn: domain.hardGrn
      ? {
          id: domain.hardGrn.id,
          title: domain.hardGrn.title,
          qc: {
            id: domain.hardGrn.qc.id,
            title: domain.hardGrn.qc.title,
            softGrn: {
              id: domain.hardGrn.qc.softGrn.id,
              title: domain.hardGrn.qc.softGrn.title,
              record: {
                id: domain.hardGrn.qc.softGrn.record.id,
                title: domain.hardGrn.qc.softGrn.record.title,
                itemCategory:
                  ITEM_CATEGORY_UI[
                    domain.hardGrn.qc.softGrn.record.itemCategory
                  ],
                sketch: domain.hardGrn.qc.softGrn.record.sketch,
                vendor: domain.hardGrn.qc.softGrn.record.vendor,
              },
            },
          },
        }
      : undefined,
    qc: domain.qc
      ? {
          id: domain.qc.id,
          title: domain.qc.title,
          softGrn: {
            id: domain.qc.softGrn.id,
            title: domain.qc.softGrn.title,
            record: {
              id: domain.qc.softGrn.record.id,
              title: domain.qc.softGrn.record.title,
              itemCategory:
                ITEM_CATEGORY_UI[domain.qc.softGrn.record.itemCategory],
              sketch: domain.qc.softGrn.record.sketch,
              vendor: domain.qc.softGrn.record.vendor,
            },
          },
        }
      : undefined,
    note: domain.note,
    itemCategory: ITEM_CATEGORY_UI[domain.itemCategory],
    items: domain.items.map(mapItemOutboundDomainToUi),
    application: mapApplicationDomainToUi(domain.application),
  };
}

/* Form -> Create DTO */
export function mapOutboundNoteFormDataToCreateDto(
  data: OutboundNoteFormData,
): OutboundNoteCreateDto {
  const hardGrnId =
    data.itemCategory === "MATERIAL" ? data.hardGrnId || null : null;
  const qcId = data.itemCategory === "TEST_MATERIAL" ? data.qcId || null : null;

  return {
    title: data.title,
    hardGrnId,
    qcId,
    note: data.note,
    itemCategory: data.itemCategory as ItemCategoryDto,
    items: data.items.map((item) => ({
      itemId: item.itemId,
      exportedQuantity: item.exportedQuantity,
    })),
  };
}

export function mapOutboundNoteFormDataToUpdateDto(
  data: OutboundNoteFormData,
): OutboundNoteUpdateDto {
  return {
    title: data.title,
    note: data.note,
    items: data.items.map((item) => ({
      itemId: item.itemId,
      exportedQuantity: item.exportedQuantity,
    })),
  };
}

export function mapOutboundNoteDetailDomainToFormData(
  domain: OutboundNoteBaseDetailDomain,
): OutboundNoteFormData {
  return {
    title: domain.title,
    hardGrnId: domain.hardGrn?.id ?? "",
    qcId: domain.qc?.id ?? "",
    note: domain.note,
    itemCategory: ITEM_CATEGORY_DOMAIN_TO_DTO[domain.itemCategory] ?? "",
    items: (domain.items ?? []).map((item) => ({
      itemId: item.itemId ?? "",
      exportedQuantity: item.exportedQuantity,
    })),
  };
}

export function mapOutboundNoteFormToSavedData(
  form: OutboundNoteFormData,
): OutboundNoteFormSavedData {
  return {
    title: form.title,
    hardGrnId: form.hardGrnId,
    qcId: form.qcId,
    note: form.note,
    itemCategory: form.itemCategory,
    items: form.items,
  };
}

export function mapOutboundNoteSavedFormToData(
  saved: OutboundNoteFormSavedData,
): OutboundNoteFormData {
  return {
    title: saved.title,
    hardGrnId: saved.hardGrnId,
    qcId: saved.qcId ?? "",
    note: saved.note,
    itemCategory: saved.itemCategory,
    items: (saved.items ?? []).map((item) => ({ ...item })),
  };
}
export function mapOutboundNoteCreateContextDtoToDomain(
  dto: OutboundNoteCreateContextDtoResponse,
): OutboundNoteCreateContextDomain {
  return {
    hardGrns: (dto.hardGrnList ?? []).map((hardGrn) => ({
      id: hardGrn.hardGrnId,
      title: hardGrn.hardGrnTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[hardGrn.hardGrnStatus],
        `Unknown outbound-note create-context hard-grn status: ${hardGrn.hardGrnStatus}`,
      ),
    })),
    qcs: (dto.qcList ?? []).map((qc) => ({
      id: qc.qcId,
      title: qc.qcTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[qc.qcStatus],
        `Unknown outbound-note create-context qc status: ${qc.qcStatus}`,
      ),
    })),
    products: (dto.productList ?? []).map(mapItemTableDtoToDomain),
    sampleProducts: (dto.sampleProductList ?? []).map(mapItemTableDtoToDomain),
    materials: (dto.materialList ?? []).map(mapItemTableDtoToDomain),
    sampleMaterials: (dto.sampleMaterialList ?? []).map(
      mapItemTableDtoToDomain,
    ),
  };
}
