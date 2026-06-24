import { department } from "./department";
import { user } from "./user";
import { perm } from "./perm";

export const system = {
  user,
  department,
  perm,
} as const;
