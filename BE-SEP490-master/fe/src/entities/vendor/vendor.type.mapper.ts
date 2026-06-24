import { VENDOR_TYPE, type VendorType } from "./vendor.model";
import { VENDOR_TYPE_UI, type VendorTypeUi } from "./vendor.ui";
import { type VendorDtoType } from "./vendor.dto";

export const VENDOR_TYPE_DTO_TO_DOMAIN: Record<VendorDtoType, VendorType> = {
  SUBCONTRACTOR: VENDOR_TYPE.subcontractor,
  SUPPLIER: VENDOR_TYPE.supplier,
};

export const VENDOR_TYPE_DOMAIN_TO_DTO: Record<VendorType, VendorDtoType> = {
  [VENDOR_TYPE.subcontractor]: "SUBCONTRACTOR",
  [VENDOR_TYPE.supplier]: "SUPPLIER",
};

export const VENDOR_TYPE_DOMAIN_TO_UI: Record<VendorType, VendorTypeUi> = {
  [VENDOR_TYPE.subcontractor]: VENDOR_TYPE_UI.subcontractor,
  [VENDOR_TYPE.supplier]: VENDOR_TYPE_UI.supplier,
};

export const VENDOR_TYPE_UI_TO_DOMAIN: Record<VendorTypeUi, VendorType> = {
  [VENDOR_TYPE_UI.subcontractor]: VENDOR_TYPE.subcontractor,
  [VENDOR_TYPE_UI.supplier]: VENDOR_TYPE.supplier,
};
