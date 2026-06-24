import { type DepartmentRole, type UserStatus } from "./user.model";
import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { PHONE_MAX_LENGTH } from "@/data/constants/auth/validation";

const SYSTEM = LOCALE_KEYS.system;

export type UserFormData = {
  userName: string;
  fullName: string;
  citizenId: string;
  email: string;
  phone: string;
  address: string;
  departmentRoles: DepartmentRole[];
  userStatus: UserStatus | "";
};

export const DEFAULT_USER_FORM: UserFormData = {
  userName: "",
  fullName: "",
  citizenId: "",
  email: "",
  phone: "",
  address: "",
  departmentRoles: [],
  userStatus: "",
};

export type UserFilters = {
  name?: string;
  department?: string;
  role?: string;
  status?: UserStatus;
};

export type UserSortField = "name" | "department" | "role" | "status";

export const USER_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(SYSTEM.user.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "department",
    label: translateKey(SYSTEM.user.labels.department),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "role",
    label: translateKey(SYSTEM.user.labels.role),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "status",
    label: translateKey(SYSTEM.user.labels.status),
    optionType: SORT_OPTION_TYPES.text,
  },
] satisfies SortConfig<UserSortField>[];

export const USER_MAX_LENGTH = {
  userName: 50,
  fullName: 100,
  citizenId: 20,
  email: 254,
  phone: PHONE_MAX_LENGTH,
} as const;

export type UserFormSavedData = {
  userName: string;
  fullName: string;
  citizenId: string;
  email: string;
  phone: string;
  address: string;
  departmentRoles: DepartmentRole[];
};
