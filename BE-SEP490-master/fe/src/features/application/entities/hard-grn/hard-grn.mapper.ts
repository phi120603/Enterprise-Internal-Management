import {
  type HardGrnTableDto,
  type HardGrnDetailDto,
  type HardGrnTableDtoResponse,
  type HardGrnDetailDtoResponse,
  type HardGrnCreateContextDtoResponse,
  type HardGrnCreateDto,
  type HardGrnUpdateContextDtoResponse,
  type HardGrnUpdateDto,
} from "./hard-grn.dto";
import {
  type HardGrnCreateContextDomain,
  type HardGrnUpdateContextDomain,
  type HardGrnBaseTableDomain,
  type HardGrnBaseDetailDomain,
  type HardGrnTableResponseDomain,
  type HardGrnDetailResponseDomain,
} from "./hard-grn.model";
import {
  type HardGrnBaseTableUi,
  type HardGrnBaseDetailUi,
} from "./hard-grn.ui";
import {
  type HardGrnFormData,
  type HardGrnFormSavedData,
} from "./hard-grn.form";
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

function mapCreatedBy(dto: HardGrnTableDto) {
  return {
    id: dto.createdBy?.userId ?? "",
    fullName: dto.createdBy?.fullName ?? "",
  };
}

function mapCreatedAt(dto: HardGrnTableDto): string {
  return dto.createdAt ?? "";
}

export function mapHardGrnCreateContextDtoToDomain(
  dto: HardGrnCreateContextDtoResponse,
): HardGrnCreateContextDomain {
  return {
    softGrns: (dto.softGrnList ?? []).map((softGrn) => ({
      id: softGrn.softGrnId,
      title: softGrn.softGrnTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[softGrn.softGrnStatus],
        `Unknown hard-grn create-context soft-grn status: ${softGrn.softGrnStatus}`,
      ),
      qcCreated: softGrn.qcCreated,
      qcApproved: softGrn.qcApproved,
      roCreated: softGrn.roCreated,
      hardGrnCreated: softGrn.hardGrnCreated,
    })),
  };
}

/* DTO -> Domain */
export function mapHardGrnTableDtoToDomain(
  dto: HardGrnTableDto,
): HardGrnBaseTableDomain {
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

export function mapHardGrnDetailDtoToDomain(
  dto: HardGrnDetailDto,
): HardGrnBaseDetailDomain {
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

export function mapHardGrnTableDtoResponseToDomain(
  dto: HardGrnTableDtoResponse,
): HardGrnTableResponseDomain {
  return {
    hardGrnList: dto.hardGrnList.map(mapHardGrnTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapHardGrnDetailDtoResponseToDomain(
  dto: HardGrnDetailDtoResponse,
): HardGrnDetailResponseDomain {
  return {
    hardGrn: mapHardGrnDetailDtoToDomain(dto.hardGrn),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    perms: dto.perms,
  };
}

export function mapHardGrnUpdateContextDtoToDomain(
  dto: HardGrnUpdateContextDtoResponse,
): HardGrnUpdateContextDomain {
  return {
    hardGrn: mapHardGrnDetailDtoToDomain(dto.hardGrn),
  };
}

/* Domain -> UI */
export function mapHardGrnBaseTableDomainToUi(
  domain: HardGrnBaseTableDomain,
): HardGrnBaseTableUi {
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

export function mapHardGrnBaseDetailDomainToUi(
  domain: HardGrnBaseDetailDomain,
): HardGrnBaseDetailUi {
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
export function mapHardGrnFormDataToCreateDto(
  data: HardGrnFormData,
): HardGrnCreateDto {
  return {
    title: data.title,
    softGrnId: data.softGrnId,
  };
}

export function mapHardGrnFormDataToUpdateDto(
  data: HardGrnFormData,
): HardGrnUpdateDto {
  return {
    title: data.title,
  };
}

export function mapHardGrnDetailDomainToFormData(
  domain: HardGrnBaseDetailDomain,
): HardGrnFormData {
  return {
    title: domain.title,
    softGrnId: domain.qc.softGrn.id,
  };
}

export function mapHardGrnFormToSavedData(
  form: HardGrnFormData,
): HardGrnFormSavedData {
  return { title: form.title, softGrnId: form.softGrnId };
}

export function mapHardGrnSavedFormToData(
  saved: HardGrnFormSavedData,
): HardGrnFormData {
  return { title: saved.title, softGrnId: saved.softGrnId };
}
