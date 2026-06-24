import { type DepartmentRole } from "./user.model";

export type UserRow = {
  userName: string;
  fullName: string;
  citizenId: string;
  email: string;
  address: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  departmentRoles: DepartmentRole[];
};

export const EMPTY_USER_ROW: UserRow = {
  userName: "",
  fullName: "",
  citizenId: "",
  email: "",
  address: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  departmentRoles: [],
};

export const USER_ROW_FIELDS: (keyof UserRow)[] = [
  "userName",
  "fullName",
  "citizenId",
  "email",
  "address",
  "phoneNumber",
  "password",
  "confirmPassword",
];
