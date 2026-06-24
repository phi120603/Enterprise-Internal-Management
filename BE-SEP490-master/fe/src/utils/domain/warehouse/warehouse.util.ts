import { ITEM_CATEGORY, type ItemCategory } from "@/entities/item";
import { WAREHOUSE_TYPE, type WarehouseType } from "@/entities/warehouse";

export function itemCategoryToWarehouseType(
  category: ItemCategory,
): WarehouseType {
  return category === ITEM_CATEGORY.material
    ? WAREHOUSE_TYPE.material
    : WAREHOUSE_TYPE.production;
}
