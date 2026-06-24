import { type UserStatusDto } from "./user.dto";
import { USER_STATUS, type UserStatus } from "./user.model";
import { USER_UI_STATUS, type UserUiStatus } from "./user.ui";

export const USER_STATUS_DTO_TO_DOMAIN: Record<UserStatusDto, UserStatus> = {
  ACTIVE: USER_STATUS.active,
  DISABLED: USER_STATUS.disabled,
};

export const USER_STATUS_DOMAIN_TO_DTO: Record<UserStatus, UserStatusDto> = {
  [USER_STATUS.active]: "ACTIVE",
  [USER_STATUS.disabled]: "DISABLED",
};

export const USER_STATUS_DOMAIN_TO_UI: Record<UserStatus, UserUiStatus> = {
  [USER_STATUS.active]: USER_UI_STATUS.active,
  [USER_STATUS.disabled]: USER_UI_STATUS.disabled,
};
