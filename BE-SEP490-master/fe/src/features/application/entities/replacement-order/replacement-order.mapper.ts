import {
  type ReplacementOrderTableDto,
  type ReplacementOrderDetailDto,
  type ReplacementOrderTableDtoResponse,
  type ReplacementOrderDetailDtoResponse,
  type ReplacementOrderCreateContextDtoResponse,
  type ReplacementOrderCreateDto,
  type ReplacementOrderUpdateContextDtoResponse,
  type ReplacementOrderUpdateDto,
} from "./replacement-order.dto";
import {
  type ReplacementOrderCreateContextDomain,
  type ReplacementOrderUpdateContextDomain,
  type ReplacementOrderBaseTableDomain,
  type ReplacementOrderBaseDetailDomain,
  type ReplacementOrderTableResponseDomain,
  type ReplacementOrderDetailResponseDomain,
} from "./replacement-order.model";
import {
  type ReplacementOrderBaseTableUi,
  type ReplacementOrderBaseDetailUi,
} from "./replacement-order.ui";
import {
  type ReplacementOrderFormData,
  type ReplacementOrderFormSavedData,
} from "./replacement-order.form";
import { assertMapped, formatDateISOToVN } from "@/utils";
import {
  mapSoftItemDetailDomainToUi,
  mapSoftItemDtoToDetailDomain,
} from "@/entities/soft-item";
import {
  ITEM_CATEGORY_UI,
  type ItemCategory,
  type ItemCategoryDto,
} from "@/entities/item";
import {
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  mapApplicationDtoToDomain,
  mapApplicationDomainToUi,
} from "../application";

const ITEM_CATEGORY_DTO_TO_DOMAIN: Record<ItemCategoryDto, ItemCategory> = {
  MATERIAL: "material",
  PRODUCT: "product",
  TEST_MATERIAL: "testMaterial",
  TEST_PRODUCT: "testProduct",
};

function mapCreatedBy(dto: ReplacementOrderTableDto) {
  return {
    id: dto.createdBy?.userId ?? "",
    fullName: dto.createdBy?.fullName ?? "",
  };
}

function mapCreatedAt(dto: ReplacementOrderTableDto): string {
  return dto.createdAt ?? "";
}

export function mapReplacementOrderCreateContextDtoToDomain(
  dto: ReplacementOrderCreateContextDtoResponse,
): ReplacementOrderCreateContextDomain {
  return {
    softGrns: (dto.softGrnList ?? []).map((softGrn) => ({
      id: softGrn.softGrnId,
      title: softGrn.softGrnTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[softGrn.softGrnStatus],
        `Unknown replacement-order create-context soft-grn status: ${softGrn.softGrnStatus}`,
      ),
      qcCreated: softGrn.qcCreated,
      qcApproved: softGrn.qcApproved,
      roCreated: softGrn.roCreated,
      hardGrnCreated: softGrn.hardGrnCreated,
    })),
  };
}

/* DTO -> Domain */
export function mapReplacementOrderTableDtoToDomain(
  dto: ReplacementOrderTableDto,
): ReplacementOrderBaseTableDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    qc: dto.qc
      ? {
          id: dto.qc.qcId,
          title: dto.qc.qcTitle,
          softGrn: {
            id: dto.qc.softGrn.softGrnId,
            title: dto.qc.softGrn.softGrnTitle,
            record: {
              id: dto.qc.softGrn.record.recordId,
              title: dto.qc.softGrn.record.recordTitle,
              itemCategory:
                ITEM_CATEGORY_DTO_TO_DOMAIN[dto.qc.softGrn.record.itemCategory],
              sketch: {
                id: dto.qc.softGrn.record.sketch.sketchId,
                name: dto.qc.softGrn.record.sketch.sketchName,
              },
              vendor: {
                id: dto.qc.softGrn.record.vendor.vendorId,
                name: dto.qc.softGrn.record.vendor.vendorName,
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
              itemCategory: "product" as ItemCategory,
              sketch: { id: "", name: "" },
              vendor: { id: "", name: "" },
            },
          },
        },
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapReplacementOrderDetailDtoToDomain(
  dto: ReplacementOrderDetailDto,
): ReplacementOrderBaseDetailDomain {
  return {
    id: dto.id,
    title: dto.title ?? "",
    createdAt: mapCreatedAt(dto),
    createdBy: mapCreatedBy(dto),
    qc: dto.qc
      ? {
          id: dto.qc.qcId,
          title: dto.qc.qcTitle,
          softGrn: {
            id: dto.qc.softGrn.softGrnId,
            title: dto.qc.softGrn.softGrnTitle,
            record: {
              id: dto.qc.softGrn.record.recordId,
              title: dto.qc.softGrn.record.recordTitle,
              itemCategory:
                ITEM_CATEGORY_DTO_TO_DOMAIN[dto.qc.softGrn.record.itemCategory],
              sketch: {
                id: dto.qc.softGrn.record.sketch.sketchId,
                name: dto.qc.softGrn.record.sketch.sketchName,
              },
              vendor: {
                id: dto.qc.softGrn.record.vendor.vendorId,
                name: dto.qc.softGrn.record.vendor.vendorName,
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
              itemCategory: "product" as ItemCategory,
              sketch: { id: "", name: "" },
              vendor: { id: "", name: "" },
            },
          },
        },
    items: (dto.items ?? []).map(mapSoftItemDtoToDetailDomain),
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapReplacementOrderTableDtoResponseToDomain(
  dto: ReplacementOrderTableDtoResponse,
): ReplacementOrderTableResponseDomain {
  return {
    replacementOrderList: dto.replacementOrderList.map(
      mapReplacementOrderTableDtoToDomain,
    ),
    perms: dto.perms,
  };
}

export function mapReplacementOrderDetailDtoResponseToDomain(
  dto: ReplacementOrderDetailDtoResponse,
): ReplacementOrderDetailResponseDomain {
  return {
    replacementOrder: mapReplacementOrderDetailDtoToDomain(
      dto.replacementOrder,
    ),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    perms: dto.perms,
  };
}

export function mapReplacementOrderUpdateContextDtoToDomain(
  dto: ReplacementOrderUpdateContextDtoResponse,
): ReplacementOrderUpdateContextDomain {
  return {
    replacementOrder: mapReplacementOrderDetailDtoToDomain(
      dto.replacementOrder,
    ),
  };
}

/* Domain -> UI */
export function mapReplacementOrderBaseTableDomainToUi(
  domain: ReplacementOrderBaseTableDomain,
): ReplacementOrderBaseTableUi {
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
    qc: {
      id: domain.qc.id,
      title: domain.qc.title,
      softGrn: {
        id: domain.qc.softGrn.id,
        title: domain.qc.softGrn.title,
        record: {
          id: domain.qc.softGrn.record.id,
          title: domain.qc.softGrn.record.title,
          itemCategory: ITEM_CATEGORY_UI[domain.qc.softGrn.record.itemCategory],
          sketch: domain.qc.softGrn.record.sketch,
          vendor: domain.qc.softGrn.record.vendor,
        },
      },
    },
    status: application.status,
    approvalStep: application.approvalStep,
    application,
  };
}

export function mapReplacementOrderBaseDetailDomainToUi(
  domain: ReplacementOrderBaseDetailDomain,
): ReplacementOrderBaseDetailUi {
  return {
    id: domain.id,
    title: domain.title,
    createdAt: formatDateISOToVN(domain.createdAt),
    createdBy: {
      id: domain.createdBy.id,
      fullName: domain.createdBy.fullName,
    },
    qc: {
      id: domain.qc.id,
      title: domain.qc.title,
      softGrn: {
        id: domain.qc.softGrn.id,
        title: domain.qc.softGrn.title,
        record: {
          id: domain.qc.softGrn.record.id,
          title: domain.qc.softGrn.record.title,
          itemCategory: ITEM_CATEGORY_UI[domain.qc.softGrn.record.itemCategory],
          sketch: domain.qc.softGrn.record.sketch,
          vendor: domain.qc.softGrn.record.vendor,
        },
      },
    },
    items: domain.items.map(mapSoftItemDetailDomainToUi),
    application: mapApplicationDomainToUi(domain.application),
  };
}

/* Form data -> Create DTO */
export function mapReplacementOrderFormDataToCreateDto(
  data: ReplacementOrderFormData,
): ReplacementOrderCreateDto {
  return {
    title: data.title,
    softGrnId: data.softGrnId,
  };
}

export function mapReplacementOrderFormDataToUpdateDto(
  data: ReplacementOrderFormData,
): ReplacementOrderUpdateDto {
  return {
    title: data.title,
  };
}

export function mapReplacementOrderDetailDomainToFormData(
  domain: ReplacementOrderBaseDetailDomain,
): ReplacementOrderFormData {
  return {
    title: domain.title,
    softGrnId: domain.qc.softGrn.id,
  };
}

export function mapReplacementOrderFormToSavedData(
  form: ReplacementOrderFormData,
): ReplacementOrderFormSavedData {
  return { title: form.title, softGrnId: form.softGrnId };
}

export function mapReplacementOrderSavedFormToData(
  saved: ReplacementOrderFormSavedData,
): ReplacementOrderFormData {
  return { title: saved.title, softGrnId: saved.softGrnId };
}
