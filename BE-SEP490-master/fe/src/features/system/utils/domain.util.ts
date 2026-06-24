import { type SelectOption } from "@/components/composite/select-field";
import { type RoleDomain } from "@/entities/role";

export type RoleSelectOption = SelectOption<string>;

export function mapRolesToOptions(roles: RoleDomain[]): RoleSelectOption[] {
  return roles.map((r) => ({ value: r.code, label: r.name }));
}
