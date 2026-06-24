import { TEXT_TONES, type TextTone } from "@/components/typography/text";
import {
  USER_UI_STATUS,
  type UserUiStatus,
  type UserTableUi,
} from "@/entities/user";

export type FilterOption = { value: string; label: string };

export function getUserStatusTone(status: UserUiStatus): TextTone | undefined {
  switch (status) {
    case USER_UI_STATUS.active:
      return TEXT_TONES.success;
    case USER_UI_STATUS.disabled:
      return TEXT_TONES.danger;
  }

  return undefined;
}

export function extractDepartmentFilterOptions(
  users: UserTableUi[],
): FilterOption[] {
  const seen = new Set<string>();
  return users
    .flatMap((u) => u.departmentRoles)
    .reduce<FilterOption[]>((acc, dr) => {
      if (dr.departmentName && !seen.has(dr.departmentName)) {
        seen.add(dr.departmentName);
        acc.push({ value: dr.departmentName, label: dr.departmentName });
      }
      return acc;
    }, []);
}

export function extractRoleFilterOptions(users: UserTableUi[]): FilterOption[] {
  const seen = new Set<string>();
  return users
    .flatMap((u) => u.departmentRoles)
    .reduce<FilterOption[]>((acc, dr) => {
      if (dr.roleName && !seen.has(dr.roleName)) {
        seen.add(dr.roleName);
        acc.push({ value: dr.roleName, label: dr.roleName });
      }
      return acc;
    }, []);
}
