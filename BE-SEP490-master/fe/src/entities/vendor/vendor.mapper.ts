import {
  type VendorTableDto,
  type VendorDetailDto,
  type VendorExportDto,
  type VendorCreateDto,
  type VendorUpdateDto,
  type VendorRecordResponse,
  type VendorCreatorDto,
  type VendorItemSourceResponse,
  type VendorTableDtoResponse,
  type VendorDetailDtoResponse,
  type VendorCreateContextDtoResponse,
  type VendorUpdateContextDtoResponse,
} from "./vendor.dto";
import {
  type VendorDetailDomain,
  type VendorTableDomain,
  type VendorCreatorDomain,
  type VendorRecordDomain,
  type VendorItemSourceDomain,
  type VendorTableResponseDomain,
  type VendorDetailResponseDomain,
  type VendorCreateContextDomain,
  type VendorUpdateContextDomain,
} from "./vendor.model";
import { type VendorExportDomain } from "./vendor.export";
import {
  type VendorTableUi,
  type VendorDetailUi,
  type VendorCreatorUi,
  type VendorRecordUi,
  type VendorItemSourceUi,
} from "./vendor.ui";
import { type VendorFormData, type VendorFormSavedData } from "./vendor.form";
import { assertMapped, formatDateISOToVN, formatVnd } from "@/utils";
import {
  VENDOR_STATUS_DTO_TO_DOMAIN,
  VENDOR_STATUS_DOMAIN_TO_DTO,
  VENDOR_STATUS_DOMAIN_TO_UI,
} from "./vendor.status.map";
import {
  VENDOR_TYPE_DTO_TO_DOMAIN,
  VENDOR_TYPE_DOMAIN_TO_DTO,
  VENDOR_TYPE_DOMAIN_TO_UI,
} from "./vendor.type.mapper";
import {
  RECORD_TYPE_DTO_TO_DOMAIN,
  RECORD_TYPE_DOMAIN_TO_UI,
} from "@/features/application/entities/record";
import {
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "@/features/application/entities/application";

/* DTO → Domain */
function mapVendorCreatorDtoToDomain(
  dto: VendorCreatorDto,
): VendorCreatorDomain {
  return {
    userId: dto.userId,
    fullName: dto.fullName,
  };
}

function mapVendorRecordDtoToDomain(
  dto: VendorRecordResponse,
): VendorRecordDomain {
  return {
    recordId: dto.recordId,
    recordTitle: dto.recordTitle,
    createdAt: dto.createdAt,
    createdBy: mapVendorCreatorDtoToDomain(dto.createBy),
    type: assertMapped(
      RECORD_TYPE_DTO_TO_DOMAIN[dto.type],
      `Unknown record type from DTO: ${dto.type}`,
    ),
    applicationStatus: assertMapped(
      APPLICATION_STATUS_DTO_TO_DOMAIN[dto.applicationStatus],
      `Unknown application status from DTO: ${dto.applicationStatus}`,
    ),
  };
}

function mapVendorItemSourceDtoToDomain(
  dto: VendorItemSourceResponse,
): VendorItemSourceDomain {
  return {
    itemId: dto.itemId,
    imageUrl: dto.imageUrl,
    itemCode: dto.itemCode,
    itemName: dto.itemName,
    itemSkuCode: dto.itemSkuCode,
    price: dto.price,
    importedQuantity: dto.importedQuantity,
    deliveryDate: dto.deliveryDate,
  };
}

/* Domain → UI */
function mapVendorCreatorDomainToUi(
  creator: VendorCreatorDomain,
): VendorCreatorUi {
  return {
    userId: creator.userId,
    fullName: creator.fullName,
  };
}

function mapVendorRecordDomainToUi(record: VendorRecordDomain): VendorRecordUi {
  return {
    recordId: record.recordId,
    recordTitle: record.recordTitle,
    createdAt: formatDateISOToVN(record.createdAt),
    createdBy: mapVendorCreatorDomainToUi(record.createdBy),
    type: assertMapped(
      RECORD_TYPE_DOMAIN_TO_UI[record.type],
      `Unknown record type from domain: ${record.type}`,
    ),
    applicationStatus: assertMapped(
      APPLICATION_STATUS_DOMAIN_TO_UI[record.applicationStatus],
      `Unknown application status from domain: ${record.applicationStatus}`,
    ),
  };
}

function mapVendorItemSourceDomainToUi(
  itemSource: VendorItemSourceDomain,
): VendorItemSourceUi {
  return {
    itemId: itemSource.itemId,
    imageUrl: itemSource.imageUrl,
    itemCode: itemSource.itemCode,
    itemName: itemSource.itemName,
    itemSkuCode: itemSource.itemSkuCode,
    price: formatVnd(itemSource.price),
    importedQuantity: itemSource.importedQuantity,
    deliveryDate: formatDateISOToVN(itemSource.deliveryDate),
  };
}

export function mapVendorTableDtoToDomain(
  dto: VendorTableDto,
): VendorTableDomain {
  const status = assertMapped(
    VENDOR_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown vendor status from DTO: ${dto.status}`,
  );
  const type = assertMapped(
    VENDOR_TYPE_DTO_TO_DOMAIN[dto.type],
    `Unknown vendor type from DTO: ${dto.type}`,
  );

  return {
    id: dto.id,
    name: dto.name,
    address: dto.address,
    description: dto.description,
    phone: dto.phone,
    status,
    type,
    createdAt: dto.createdAt,
  };
}

export function mapVendorDetailDtoToDomain(
  dto: VendorDetailDto,
): VendorDetailDomain {
  const status = assertMapped(
    VENDOR_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown vendor status from DTO: ${dto.status}`,
  );
  const type = assertMapped(
    VENDOR_TYPE_DTO_TO_DOMAIN[dto.type],
    `Unknown vendor type from DTO: ${dto.type}`,
  );

  return {
    id: dto.id,
    name: dto.name,
    address: dto.address,
    description: dto.description,
    phone: dto.phone,
    status,
    type,
    createdAt: dto.createdAt,
    records: dto.records.map(mapVendorRecordDtoToDomain),
    itemSources: dto.itemSources.map(mapVendorItemSourceDtoToDomain),
  };
}

/* Domain → UI */
export function mapVendorTableDomainToUi(
  vendor: VendorTableDomain,
): VendorTableUi {
  const status = assertMapped(
    VENDOR_STATUS_DOMAIN_TO_UI[vendor.status],
    `Unknown vendor domain status: ${vendor.status}`,
  );
  const type = assertMapped(
    VENDOR_TYPE_DOMAIN_TO_UI[vendor.type],
    `Unknown vendor domain type: ${vendor.type}`,
  );

  return {
    id: vendor.id,
    name: vendor.name,
    address: vendor.address,
    description: vendor.description,
    phone: vendor.phone,
    status,
    type,
    createdAt: vendor.createdAt,
  };
}

export function mapVendorDetailDomainToUi(
  vendor: VendorDetailDomain,
): VendorDetailUi {
  const status = assertMapped(
    VENDOR_STATUS_DOMAIN_TO_UI[vendor.status],
    `Unknown vendor domain status: ${vendor.status}`,
  );
  const type = assertMapped(
    VENDOR_TYPE_DOMAIN_TO_UI[vendor.type],
    `Unknown vendor domain type: ${vendor.type}`,
  );

  return {
    id: vendor.id,
    name: vendor.name,
    address: vendor.address,
    description: vendor.description,
    phone: vendor.phone,
    status,
    type,
    createdAt: vendor.createdAt,
    records: vendor.records.map(mapVendorRecordDomainToUi),
    itemSources: vendor.itemSources.map(mapVendorItemSourceDomainToUi),
  };
}

/* Domain → FormData */
export function mapVendorDomainToForm(
  vendor: VendorDetailDomain,
): VendorFormData {
  return {
    name: vendor.name,
    address: vendor.address,
    description: vendor.description,
    phone: vendor.phone,
    status: vendor.status,
    type: vendor.type,
  };
}

/* FormData → DTO */
export function mapVendorFormToCreateDto(
  data: VendorFormData,
): VendorCreateDto {
  const type = assertMapped(
    VENDOR_TYPE_DOMAIN_TO_DTO[data.type],
    `Unknown vendor type to DTO: ${data.type}`,
  );

  return {
    name: data.name,
    address: data.address,
    description: data.description,
    phone: data.phone,
    type,
  };
}

export function mapVendorFormToUpdateDto(
  data: VendorFormData,
): VendorUpdateDto {
  const status = assertMapped(
    VENDOR_STATUS_DOMAIN_TO_DTO[data.status],
    `Unknown vendor status to DTO: ${data.status}`,
  );

  return {
    name: data.name,
    address: data.address,
    description: data.description,
    phone: data.phone,
    status,
    isUpdatingStatus: false,
  };
}

export function mapVendorFormToUpdateDtoWithOriginalStatus(
  data: VendorFormData,
  originalStatus: VendorFormData["status"],
): VendorUpdateDto {
  const dto = mapVendorFormToUpdateDto(data);
  const originalStatusDto = VENDOR_STATUS_DOMAIN_TO_DTO[originalStatus];

  return {
    ...dto,
    isUpdatingStatus: originalStatusDto !== dto.status,
  };
}

/* Export DTO → Domain */
export function mapVendorExportDtoToDomain(
  dto: VendorExportDto,
): VendorExportDomain {
  const domainStatus = assertMapped(
    VENDOR_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown vendor status from DTO: ${dto.status}`,
  );
  const uiStatus = assertMapped(
    VENDOR_STATUS_DOMAIN_TO_UI[domainStatus],
    `Unknown vendor domain status: ${domainStatus}`,
  );
  const domainType = assertMapped(
    VENDOR_TYPE_DTO_TO_DOMAIN[dto.type],
    `Unknown vendor type from DTO: ${dto.type}`,
  );
  const uiType = assertMapped(
    VENDOR_TYPE_DOMAIN_TO_UI[domainType],
    `Unknown vendor domain type: ${domainType}`,
  );

  return {
    id: dto.id,
    name: dto.name,
    status: uiStatus,
    type: uiType,
    createdAt: dto.createdAt,
  };
}

/* FormData <-> SavedData */
export function mapVendorFormToSavedData(
  form: VendorFormData,
): VendorFormSavedData {
  return {
    name: form.name,
    address: form.address,
    description: form.description,
    phone: form.phone,
    status: form.status,
    type: form.type,
  };
}

export function mapVendorSavedFormToData(
  saved: VendorFormSavedData,
): VendorFormData {
  return { ...saved };
}

/* DTO → Domain (response wrappers + contexts) */
export function mapVendorTableDtoResponseToDomain(
  dto: VendorTableDtoResponse,
): VendorTableResponseDomain {
  const rows = dto.page.items ?? [];

  return {
    page: {
      items: rows.map(mapVendorTableDtoToDomain),
      total: Number(dto.page.total ?? rows.length),
    },
    perms: {
      canViewDetail: dto.perms.canViewDetail,
      canCreate: dto.perms.canCreate,
    },
  };
}

export function mapVendorDetailDtoResponseToDomain(
  dto: VendorDetailDtoResponse,
): VendorDetailResponseDomain {
  return {
    vendor: mapVendorDetailDtoToDomain(dto.vendor),
    perms: {
      canUpdate: dto.perms.canUpdate,
      canViewItemDetail: dto.perms.canViewItemDetail,
      canViewRecordDetail: dto.perms.canViewRecordDetail,
    },
  };
}

export function mapVendorCreateContextDtoToDomain(
  _dto: VendorCreateContextDtoResponse,
): VendorCreateContextDomain {
  return {} as VendorCreateContextDomain;
}

export function mapVendorUpdateContextDtoToDomain(
  dto: VendorUpdateContextDtoResponse,
): VendorUpdateContextDomain {
  return {
    vendor: mapVendorDetailDtoToDomain(dto.vendor),
    canUpdateStatus: dto.canUpdateStatus,
    isPermittedToUpdateStatus: dto.isPermittedToUpdateStatus,
    hasActiveRecords: dto.hasActiveRecords,
  };
}
