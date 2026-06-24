import { VENDOR_STATUS, type VendorStatus } from "./vendor.model";
import { VENDOR_STATUS_UI, type VendorStatusUi } from "./vendor.ui";
import { type VendorDtoStatus } from "./vendor.dto";

// Status maps
export const VENDOR_STATUS_DTO_TO_DOMAIN: Record<
  VendorDtoStatus,
  VendorStatus
> = {
  ACTIVE: VENDOR_STATUS.active,
  INACTIVE: VENDOR_STATUS.inactive,
};

export const VENDOR_STATUS_DOMAIN_TO_DTO: Record<
  VendorStatus,
  VendorDtoStatus
> = {
  [VENDOR_STATUS.active]: "ACTIVE",
  [VENDOR_STATUS.inactive]: "INACTIVE",
};

export const VENDOR_STATUS_DOMAIN_TO_UI: Record<VendorStatus, VendorStatusUi> =
  {
    [VENDOR_STATUS.active]: VENDOR_STATUS_UI.active,
    [VENDOR_STATUS.inactive]: VENDOR_STATUS_UI.inactive,
  };

export const VENDOR_STATUS_UI_TO_DOMAIN: Record<VendorStatusUi, VendorStatus> =
  {
    [VENDOR_STATUS_UI.active]: VENDOR_STATUS.active,
    [VENDOR_STATUS_UI.inactive]: VENDOR_STATUS.inactive,
  };
