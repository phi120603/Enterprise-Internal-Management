import {
  type WarehouseCreateContextDtoResponse,
  type WarehouseCreateDto,
  type WarehouseDetailDto,
  type WarehouseDetailDtoResponse,
  type WarehouseTableDto,
  type WarehouseTableDtoResponse,
  type WarehouseUpdateContextDtoResponse,
  type WarehouseUpdateDto,
} from "./warehouse.dto";
import {
  type WarehouseFormData,
  type WarehouseFormSavedData,
} from "./warehouse.form";
import {
  type WarehouseCreateContextDomain,
  type WarehouseDetailDomain,
  type WarehouseDetailResponseDomain,
  type WarehouseTableDomain,
  type WarehouseTableResponseDomain,
  type WarehouseUpdateContextDomain,
} from "./warehouse.model";
import { type WarehouseDetailUi, type WarehouseTableUi } from "./warehouse.ui";
import { mapItemDetailDtoToDomain } from "@/entities/item";
import {
  WAREHOUSE_TYPE_DOMAIN_TO_DTO,
  WAREHOUSE_TYPE_DTO_TO_DOMAIN,
  WAREHOUSE_TYPE_DOMAIN_TO_UI,
} from "./warehouse.type.mapper";
import { formatDateISOToVN } from "@/utils";

/* DTO -> Domain */
export function mapWarehouseTableDtoToDomain(
  dto: WarehouseTableDto,
): WarehouseTableDomain {
  const warehouseType = WAREHOUSE_TYPE_DTO_TO_DOMAIN[dto.warehouseType];

  return {
    id: dto.id,
    name: dto.name,
    createdAt: dto.createdAt,
    description: dto.description,
    warehouseType,
  };
}

export function mapWarehouseDetailDtoToDomain(
  dto: WarehouseDetailDto,
): WarehouseDetailDomain {
  const warehouseType = WAREHOUSE_TYPE_DTO_TO_DOMAIN[dto.warehouseType];

  return {
    id: dto.id,
    name: dto.name,
    createdAt: dto.createdAt,
    description: dto.description,
    warehouseType,
    items: dto.items.map(mapItemDetailDtoToDomain),
  };
}

export function mapWarehouseTableResponseDtoToDomain(
  dto: WarehouseTableDtoResponse,
): WarehouseTableResponseDomain {
  const rows = dto.page.items ?? [];

  return {
    page: {
      items: rows.map(mapWarehouseTableDtoToDomain),
      total: Number(dto.page.total ?? rows.length),
    },
    perms: dto.perms,
  };
}

export function mapWarehouseDetailResponseDtoToDomain(
  dto: WarehouseDetailDtoResponse,
): WarehouseDetailResponseDomain {
  return {
    warehouse: mapWarehouseDetailDtoToDomain(dto.warehouse),
    perms: dto.perms,
  };
}

export function mapWarehouseCreateContextDtoToDomain(
  _dto: WarehouseCreateContextDtoResponse,
): WarehouseCreateContextDomain {
  return {};
}

export function mapWarehouseUpdateContextDtoToDomain(
  dto: WarehouseUpdateContextDtoResponse,
): WarehouseUpdateContextDomain {
  return {
    warehouse: mapWarehouseDetailDtoToDomain(dto.warehouse),
  };
}

/* Domain -> UI */
export function mapWarehouseTableDomainToUi(
  warehouse: WarehouseTableDomain,
): WarehouseTableUi {
  return {
    id: warehouse.id,
    name: warehouse.name,
    createdAt: formatDateISOToVN(warehouse.createdAt),
    description: warehouse.description,
    warehouseType: WAREHOUSE_TYPE_DOMAIN_TO_UI[warehouse.warehouseType],
  };
}

export function mapWarehouseDetailDomainToUi(
  warehouse: WarehouseDetailDomain,
): WarehouseDetailUi {
  return {
    id: warehouse.id,
    name: warehouse.name,
    createdAt: formatDateISOToVN(warehouse.createdAt),
    description: warehouse.description,
    warehouseType: WAREHOUSE_TYPE_DOMAIN_TO_UI[warehouse.warehouseType],
  };
}

/* Domain -> Form */
export function mapWarehouseDomainToForm(
  warehouse: WarehouseDetailDomain,
): WarehouseFormData {
  return {
    name: warehouse.name,
    description: warehouse.description,
    warehouseType: warehouse.warehouseType,
  };
}

/* Form -> DTO */
export function mapWarehouseFormToCreateDto(
  data: WarehouseFormData,
): WarehouseCreateDto {
  return {
    name: data.name,
    description: data.description,
    warehouseType: WAREHOUSE_TYPE_DOMAIN_TO_DTO[data.warehouseType],
  };
}

export function mapWarehouseFormToUpdateDto(
  data: WarehouseFormData,
): WarehouseUpdateDto {
  return {
    name: data.name,
    description: data.description,
  };
}

/* FormData <-> SavedData */
export function mapWarehouseFormToSavedData(
  form: WarehouseFormData,
): WarehouseFormSavedData {
  return {
    name: form.name,
    description: form.description,
    warehouseType: form.warehouseType,
  };
}

export function mapWarehouseSavedFormToData(
  saved: WarehouseFormSavedData,
): WarehouseFormData {
  return {
    name: saved.name,
    description: saved.description,
    warehouseType: saved.warehouseType,
  };
}
