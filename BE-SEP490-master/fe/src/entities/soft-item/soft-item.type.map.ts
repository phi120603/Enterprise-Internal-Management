import { type SoftItemCategoryDto } from "./soft-item.dto";
import { SOFT_ITEM_CATEGORY, type SoftItemCategory } from "./soft-item.model";

export const SOFT_ITEM_CATEGORY_DTO_TO_DOMAIN: Record<
  SoftItemCategoryDto,
  SoftItemCategory
> = {
  MATERIAL: SOFT_ITEM_CATEGORY.material,
  PRODUCT: SOFT_ITEM_CATEGORY.product,
  TEST_MATERIAL: SOFT_ITEM_CATEGORY.testMaterial,
  TEST_PRODUCT: SOFT_ITEM_CATEGORY.testProduct,
};

export const SOFT_ITEM_CATEGORY_DOMAIN_TO_DTO: Record<
  SoftItemCategory,
  SoftItemCategoryDto
> = {
  [SOFT_ITEM_CATEGORY.material]: "MATERIAL",
  [SOFT_ITEM_CATEGORY.product]: "PRODUCT",
  [SOFT_ITEM_CATEGORY.testMaterial]: "TEST_MATERIAL",
  [SOFT_ITEM_CATEGORY.testProduct]: "TEST_PRODUCT",
};
