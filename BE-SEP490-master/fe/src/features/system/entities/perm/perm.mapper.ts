import {
  type PermTableDto,
  type PermDetailDto,
  type PermTableDtoResponse,
  type PermDetailDtoResponse,
} from "./perm.dto";
import {
  type PermTableDomain,
  type PermDetailDomain,
  type PermTableResponseDomain,
} from "./perm.model";
import {
  type PermTableUi,
  type PermDetailUi,
  type PermTableResponseUi,
} from "./perm.ui";
import { mapPermItemDtoToDomain, mapPermItemDomainToUi } from "../perm-item";
import {
  PERM_TYPE_DTO_TO_DOMAIN,
  PERM_TYPE_DOMAIN_TO_UI,
} from "./perm.type.map";

/* DTO → Domain */
export function mapPermTableDtoToDomain(dto: PermTableDto): PermTableDomain {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    adminPermission: dto.adminPermission,
    permissionType: PERM_TYPE_DTO_TO_DOMAIN[dto.permissionType],
  };
}

export function mapPermDetailDtoToDomain(dto: PermDetailDto): PermDetailDomain {
  return {
    id: dto.id,
    permItems: dto.permList.map(mapPermItemDtoToDomain),
  };
}

export function mapPermTableResponseDtoToDomain(
  dto: PermTableDtoResponse,
): PermTableResponseDomain {
  return {
    permList: dto.permList.map(mapPermTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapPermDetailResponseDtoToDomain(
  dto: PermDetailDtoResponse,
): PermDetailDomain {
  return mapPermDetailDtoToDomain(dto);
}

/* Domain → UI */
export function mapPermTableDomainToUi(domain: PermTableDomain): PermTableUi {
  return {
    id: domain.id,
    name: domain.name,
    description: domain.description,
    adminPermission: domain.adminPermission,
    permissionType: PERM_TYPE_DOMAIN_TO_UI[domain.permissionType],
  };
}

export function mapPermDetailDomainToUi(
  domain: PermDetailDomain,
): PermDetailUi {
  return {
    id: domain.id,
    permItems: domain.permItems.map(mapPermItemDomainToUi),
  };
}

export function mapPermTableResponseDomainToUi(
  domain: PermTableResponseDomain,
): PermTableResponseUi {
  return {
    permList: domain.permList.map(mapPermTableDomainToUi),
    perms: domain.perms,
  };
}
