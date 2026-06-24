import {
  type RecordCreateDto,
  type RecordCreateContextDtoResponse,
  type RecordCreatedByDto,
  type RecordDetailDto,
  type RecordDetailDtoResponse,
  type RecordExportDto,
  type RecordSketchDto,
  type RecordTableDto,
  type RecordTableDtoResponse,
  type RecordDtoType,
} from "./record.dto";
import { type RecordExportDomain } from "./record.export";
import {
  type RecordFormData,
  type RecordFormSavedData,
  DEFAULT_RECORD_FORM,
} from "./record.form";
import {
  RECORD_TYPE,
  type RecordType,
  type RecordCreateContextDomain,
  type RecordTableDomain,
  type RecordDetailDomain,
  type RecordDetailResponseDomain,
  type RecordTableResponseDomain,
} from "./record.model";
import {
  type RecordDetailUi,
  type RecordTableUi,
  type RecordUiType,
  RECORD_UI_TYPE,
  RECORD_ITEM_CATEGORY_DOMAIN_TO_UI,
} from "./record.ui";
import { assertMapped, formatDateTimeISOToVN, formatVnd } from "@/utils";
import {
  VENDOR_TYPE_DOMAIN_TO_DTO,
  VENDOR_TYPE_DTO_TO_DOMAIN,
  mapVendorTableDtoToDomain,
  mapVendorTableDomainToUi,
} from "@/entities/vendor";
import {
  mapSketchDetailResponseDtoToDomain,
  SKETCH_STATUS_DTO_TO_DOMAIN,
} from "@/entities/sketch";
import {
  ITEM_CATEGORY_DTO_TO_DOMAIN,
  ITEM_CATEGORY_DOMAIN_TO_DTO,
} from "@/entities/item";
import {
  mapApplicationDtoToDomain,
  mapApplicationDomainToUi,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "../application";

const RECORD_TYPE_DTO_TO_DOMAIN: Record<RecordDtoType, RecordType> = {
  CONTRACT: RECORD_TYPE.contract,
  QTTU: RECORD_TYPE.qttu,
};

const RECORD_TYPE_DOMAIN_TO_DTO: Record<RecordType, RecordDtoType> = {
  [RECORD_TYPE.contract]: "CONTRACT",
  [RECORD_TYPE.qttu]: "QTTU",
};

const RECORD_TYPE_DOMAIN_TO_UI: Record<RecordType, RecordUiType> = {
  [RECORD_TYPE.contract]: RECORD_UI_TYPE.contract,
  [RECORD_TYPE.qttu]: RECORD_UI_TYPE.qttu,
};

export {
  RECORD_TYPE_DTO_TO_DOMAIN,
  RECORD_TYPE_DOMAIN_TO_DTO,
  RECORD_TYPE_DOMAIN_TO_UI,
};

function mapRecordSketchDtoToDomain(
  dto: RecordSketchDto,
): RecordDetailDomain["technicalSketch"] {
  return {
    id: dto.sketchId,
    name: dto.sketchName,
    status: assertMapped(
      SKETCH_STATUS_DTO_TO_DOMAIN[dto.sketchStatus],
      `Unknown record sketch status from DTO: ${dto.sketchStatus}`,
    ),
    type: dto.type,
  };
}

export function mapRecordCreateContextDtoToDomain(
  dto: RecordCreateContextDtoResponse,
): RecordCreateContextDomain {
  return {
    sketches: (dto.sketchList ?? []).map(mapRecordSketchDtoToDomain),
    subcontractorVendors: (dto.subcontractorVendorList ?? []).map((vendor) => ({
      id: vendor.vendorId,
      name: vendor.vendorName,
      type: assertMapped(
        VENDOR_TYPE_DTO_TO_DOMAIN[vendor.vendorType],
        `Unknown record create-context vendor type from DTO: ${vendor.vendorType}`,
      ),
    })),
    supplierVendors: (dto.supplierVendorList ?? []).map((vendor) => ({
      id: vendor.vendorId,
      name: vendor.vendorName,
      type: assertMapped(
        VENDOR_TYPE_DTO_TO_DOMAIN[vendor.vendorType],
        `Unknown record create-context vendor type from DTO: ${vendor.vendorType}`,
      ),
    })),
    materialOutboundNotes: (dto.materialOutboundNoteList ?? []).map((obn) => ({
      id: obn.outboundNoteId,
      title: obn.outboundNoteTitle,
      isRecordCreated: obn.isRecordCreated,
    })),
    testMaterialOutboundNotes: (dto.testMaterialOutboundNoteList ?? []).map(
      (obn) => ({
        id: obn.outboundNoteId,
        title: obn.outboundNoteTitle,
        isRecordCreated: obn.isRecordCreated,
      }),
    ),
    canCreateForRawMaterial: dto.canCreateForRawMaterial,
    canCreateForFinishedProduct: dto.canCreateForFinishedProduct,
  };
}

function mapRecordCreatedByDtoToDomain(
  dto: RecordCreatedByDto,
): RecordDetailDomain["createdBy"] {
  const raw = dto as Record<string, unknown>;

  return {
    userId: String(raw.userId ?? ""),
    name:
      typeof raw.name === "string"
        ? raw.name
        : typeof raw.fullName === "string"
          ? raw.fullName
          : "",
  };
}

/** DTO -> Domain */
export function mapRecordTableDtoToDomain(
  dto: RecordTableDto,
): RecordTableDomain {
  return {
    id: dto.id,
    title: dto.name,
    createdAt: dto.createdAt,
    createdBy: mapRecordCreatedByDtoToDomain(dto.createdBy),
    type: assertMapped(
      RECORD_TYPE_DTO_TO_DOMAIN[dto.type],
      `Unknown record type from DTO: ${dto.type}`,
    ),
    itemCategory: assertMapped(
      ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
      `Unknown record itemCategory from DTO: ${dto.itemCategory}`,
    ),
    vendor: mapVendorTableDtoToDomain(dto.vendor),
    technicalSketch: mapRecordSketchDtoToDomain(dto.technicalSketch),
    application: mapApplicationDtoToDomain(dto.application),
    isSoftGrnCreated: dto.softGrnCreated,
  };
}

export function mapRecordDetailDtoToDomain(
  dto: RecordDetailDto,
): RecordDetailDomain {
  return {
    id: dto.id,
    title: dto.name,
    createdAt: dto.createdAt,
    createdBy: mapRecordCreatedByDtoToDomain(dto.createdBy),
    type: assertMapped(
      RECORD_TYPE_DTO_TO_DOMAIN[dto.type],
      `Unknown record type from DTO: ${dto.type}`,
    ),
    itemCategory: assertMapped(
      ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
      `Unknown record itemCategory from DTO: ${dto.itemCategory}`,
    ),
    vendor: mapVendorTableDtoToDomain(dto.vendor),
    technicalSketch: mapRecordSketchDtoToDomain(dto.technicalSketch),
    application: mapApplicationDtoToDomain(dto.application),
    paymentAmount: dto.paymentAmount,
    imageUrl: dto.imageUrl,
  };
}

export function mapRecordTableDtoResponseToDomain(
  dto: RecordTableDtoResponse,
): RecordTableResponseDomain {
  return {
    recordList: dto.recordList.map(mapRecordTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapRecordDetailDtoResponseToDomain(
  dto: RecordDetailDtoResponse,
): RecordDetailResponseDomain {
  return {
    record: mapRecordDetailDtoToDomain(dto.record),
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    sketch: mapSketchDetailResponseDtoToDomain(dto.sketch),
    perms: dto.perms,
  };
}

/** Domain -> UI */
export function mapRecordTableDomainToUi(
  record: RecordTableDomain,
): RecordTableUi {
  const application = mapApplicationDomainToUi(record.application);

  return {
    id: record.id,
    title: record.title,
    createdAt: formatDateTimeISOToVN(record.createdAt),
    applicationCreatedAt: application.createdAt,
    createdBy: record.createdBy,
    type: assertMapped(
      RECORD_TYPE_DOMAIN_TO_UI[record.type],
      `Missing UI mapping for record type: ${record.type}`,
    ),
    itemCategory: assertMapped(
      RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[record.itemCategory],
      `Missing UI mapping for record itemCategory: ${record.itemCategory}`,
    ),
    vendor: mapVendorTableDomainToUi(record.vendor),
    technicalSketch: record.technicalSketch,
    creatorName: record.createdBy.name,
    vendorName: record.vendor.name,
    status: APPLICATION_STATUS_DOMAIN_TO_UI[record.application.status],
    approvalStep: application.approvalStep,
    application,
    isSoftGrnCreated: record.isSoftGrnCreated,
  };
}

export function mapRecordDetailDomainToUi(
  record: RecordDetailDomain,
): RecordDetailUi {
  const application = mapApplicationDomainToUi(record.application);
  return {
    id: record.id,
    title: record.title,
    createdAt: formatDateTimeISOToVN(record.createdAt),
    applicationCreatedAt: application.createdAt,
    createdBy: record.createdBy,
    type: assertMapped(
      RECORD_TYPE_DOMAIN_TO_UI[record.type],
      `Missing UI mapping for record type: ${record.type}`,
    ),
    itemCategory: assertMapped(
      RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[record.itemCategory],
      `Missing UI mapping for record itemCategory: ${record.itemCategory}`,
    ),
    vendor: mapVendorTableDomainToUi(record.vendor),
    technicalSketch: record.technicalSketch,
    creatorName: record.createdBy.name,
    vendorName: record.vendor.name,
    status: APPLICATION_STATUS_DOMAIN_TO_UI[record.application.status],
    approvalStep: application.approvalStep,
    application,
    paymentAmount: formatVnd(record.paymentAmount),
  };
}

/** Domain -> FormData */
export function mapRecordDomainToForm(
  record: RecordDetailDomain,
): RecordFormData {
  return {
    type: record.type,
    name: record.title,
    itemCategory: record.itemCategory,
    vendor: {
      id: record.vendor.id,
      name: record.vendor.name,
      address: "",
      description: "",
      phone: "",
      status: record.vendor.status,
      type: record.vendor.type,
    },
    technicalSketchId: record.technicalSketch.id,
    paymentAmount: record.paymentAmount,
    outboundNoteId: null,
  };
}

/** FormData -> DTO */
export function mapRecordFormDataToCreateDto(
  data: RecordFormData,
): RecordCreateDto {
  return {
    type: assertMapped(
      RECORD_TYPE_DOMAIN_TO_DTO[data.type],
      `Missing DTO mapping for record type: ${data.type}`,
    ),
    name: data.name,
    itemCategory: assertMapped(
      ITEM_CATEGORY_DOMAIN_TO_DTO[data.itemCategory],
      `Missing DTO mapping for record itemCategory: ${data.itemCategory}`,
    ),
    vendor: {
      id: data.vendor.id,
      name: data.vendor.name,
      address: data.vendor.address,
      description: data.vendor.description,
      phone: data.vendor.phone,
      type: assertMapped(
        VENDOR_TYPE_DOMAIN_TO_DTO[data.vendor.type],
        `Missing DTO mapping for vendor type: ${data.vendor.type}`,
      ),
    },
    technicalSketchId: data.technicalSketchId,
    outboundNoteId: data.outboundNoteId,
    paymentAmount: data.paymentAmount,
  };
}

/** Export DTO -> Domain */
export function mapRecordExportDtoToDomain(
  dto: RecordExportDto,
): RecordExportDomain {
  const domainType = assertMapped(
    RECORD_TYPE_DTO_TO_DOMAIN[dto.type],
    `Unknown record type from export DTO: ${dto.type}`,
  );
  const uiType: RecordUiType = assertMapped(
    RECORD_TYPE_DOMAIN_TO_UI[domainType],
    `Missing UI mapping for record type: ${domainType}`,
  );

  const domainItemCategory = assertMapped(
    ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
    `Unknown record itemCategory from export DTO: ${dto.itemCategory}`,
  );
  const uiItemCategory = assertMapped(
    RECORD_ITEM_CATEGORY_DOMAIN_TO_UI[domainItemCategory],
    `Missing UI mapping for record itemCategory: ${domainItemCategory}`,
  );

  return {
    id: dto.id,
    name: dto.name,
    createdAt: dto.createdAt,
    type: uiType,
    itemCategory: uiItemCategory,
    vendorName: dto.vendor.name,
  };
}

/** FormData -> SavedData (shallow fields only, vendor excluded) */
export function mapRecordFormToSavedData(
  form: RecordFormData,
): RecordFormSavedData {
  return {
    type: form.type,
    name: form.name,
    itemCategory: form.itemCategory,
    technicalSketchId: form.technicalSketchId,
    paymentAmount: form.paymentAmount,
  };
}

/** SavedData -> FormData (vendor defaults to DEFAULT_RECORD_VENDOR) */
export function mapRecordSavedFormToData(
  saved: RecordFormSavedData,
): RecordFormData {
  return {
    ...DEFAULT_RECORD_FORM,
    type: saved.type,
    name: saved.name,
    itemCategory: saved.itemCategory,
    technicalSketchId: saved.technicalSketchId,
    paymentAmount: saved.paymentAmount,
  };
}
