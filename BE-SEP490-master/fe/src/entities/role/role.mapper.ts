import { type RoleDto } from "./role.dto";
import { type RoleDomain } from "./role.model";
import { type RoleUi } from "./role.ui";

/* DTO → Domain */
export function mapRoleDtoToDomain(dto: RoleDto): RoleDomain {
  return {
    id: dto.id,
    name: dto.roleName,
    code: dto.codeRole,
  };
}

/* Domain → UI */
export function mapRoleDomainToUi(role: RoleDomain): RoleUi {
  return {
    id: role.id,
    name: role.name,
    code: role.code,
  };
}
