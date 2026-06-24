import { type ItemStatusDto } from "./item.dto";
import { ITEM_STATUS, type ItemStatus } from "./item.model";

export const ITEM_STATUS_DTO_TO_DOMAIN: Record<ItemStatusDto, ItemStatus> = {
  ACTIVE: ITEM_STATUS.active,
  INACTIVE: ITEM_STATUS.inactive,
  DISCONTINUED: ITEM_STATUS.discontinued,
};

export const ITEM_STATUS_DOMAIN_TO_DTO: Record<ItemStatus, ItemStatusDto> = {
  [ITEM_STATUS.active]: "ACTIVE",
  [ITEM_STATUS.inactive]: "INACTIVE",
  [ITEM_STATUS.discontinued]: "DISCONTINUED",
};
