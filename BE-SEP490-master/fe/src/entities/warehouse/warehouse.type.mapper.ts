import { type WarehouseDtoType } from "./warehouse.dto";
import { WAREHOUSE_TYPE, type WarehouseType } from "./warehouse.model";
import { WAREHOUSE_TYPE_LABEL, type WarehouseTypeUi } from "./warehouse.ui";

export const WAREHOUSE_TYPE_DTO_TO_DOMAIN: Record<
  WarehouseDtoType,
  WarehouseType
> = {
  MATERIAL: WAREHOUSE_TYPE.material,
  PRODUCTION: WAREHOUSE_TYPE.production,
};

export const WAREHOUSE_TYPE_DOMAIN_TO_DTO: Record<
  WarehouseType,
  WarehouseDtoType
> = {
  [WAREHOUSE_TYPE.material]: "MATERIAL",
  [WAREHOUSE_TYPE.production]: "PRODUCTION",
};

export const WAREHOUSE_TYPE_DOMAIN_TO_UI: Record<
  WarehouseType,
  WarehouseTypeUi
> = {
  [WAREHOUSE_TYPE.material]: WAREHOUSE_TYPE_LABEL.MATERIAL,
  [WAREHOUSE_TYPE.production]: WAREHOUSE_TYPE_LABEL.PRODUCTION,
};

export const WAREHOUSE_TYPE_UI_TO_DOMAIN: Record<
  WarehouseTypeUi,
  WarehouseType
> = {
  [WAREHOUSE_TYPE_LABEL.MATERIAL]: WAREHOUSE_TYPE.material,
  [WAREHOUSE_TYPE_LABEL.PRODUCTION]: WAREHOUSE_TYPE.production,
};
