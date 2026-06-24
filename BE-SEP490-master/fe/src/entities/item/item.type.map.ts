import { type ItemCategoryDto } from "./item.dto";
import { ITEM_CATEGORY, type ItemCategory } from "./item.model";

export const ITEM_CATEGORY_DTO_TO_DOMAIN: Record<
  ItemCategoryDto,
  ItemCategory
> = {
  MATERIAL: ITEM_CATEGORY.material,
  PRODUCT: ITEM_CATEGORY.product,
  TEST_MATERIAL: ITEM_CATEGORY.testMaterial,
  TEST_PRODUCT: ITEM_CATEGORY.testProduct,
};

export const ITEM_CATEGORY_DOMAIN_TO_DTO: Record<
  ItemCategory,
  ItemCategoryDto
> = {
  [ITEM_CATEGORY.material]: "MATERIAL",
  [ITEM_CATEGORY.product]: "PRODUCT",
  [ITEM_CATEGORY.testMaterial]: "TEST_MATERIAL",
  [ITEM_CATEGORY.testProduct]: "TEST_PRODUCT",
};
