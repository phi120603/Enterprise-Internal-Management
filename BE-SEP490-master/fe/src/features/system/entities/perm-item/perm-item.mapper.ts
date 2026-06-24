import { type PermItemDto } from "./perm-item.dto";
import { type PermItemDomain } from "./perm-item.model";
import { type PermItemUi } from "./perm-item.ui";

/* DTO → Domain */
export function mapPermItemDtoToDomain(dto: PermItemDto): PermItemDomain {
  return {
    id: dto.id,
    departmentId: dto.departmentId,
    departmentName: dto.departmentName,
    roleId: dto.roleId,
    roleName: dto.roleName,
    permit: dto.permit,
  };
}

/* Domain → UI */
export function mapPermItemDomainToUi(domain: PermItemDomain): PermItemUi {
  return {
    id: domain.id,
    departmentId: domain.departmentId,
    departmentName: domain.departmentName,
    roleId: domain.roleId,
    roleName: domain.roleName,
    permit: domain.permit,
  };
}
