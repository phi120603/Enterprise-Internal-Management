import {
  mapItemTableDtoToDomain,
  ITEM_CATEGORY_UI,
  type ItemCategory,
  type ItemCategoryDto,
  isItemMaterialCategory,
  isItemProductCategory,
} from "@/entities/item";
import { WAREHOUSE_TYPE_DTO_TO_DOMAIN } from "@/entities/warehouse";
import { getDisplayApprovalStepNo } from "@/features/application/utils";
import {
  mapSoftItemDetailDomainToUi,
  mapSoftItemDtoToDetailDomain,
} from "@/entities/soft-item";
import {
  APPLICATION_STATUS_DTO_TO_DOMAIN,
  APPLICATION_STATUS_DOMAIN_TO_UI,
  mapApplicationDomainToUi,
  mapApplicationDtoToDomain,
} from "../application";
import { mapRecordDetailDtoToDomain } from "../record";
import { mapReplacementOrderDetailDtoToDomain } from "../replacement-order";
import { mapSketchDetailResponseDtoToDomain } from "@/entities/sketch";
import {
  type SoftGrnCreateContextDtoResponse,
  type SoftGrnUpdateContextDtoResponse,
  type SoftGrnTableDto,
  type SoftGrnDetailDto,
  type SoftGrnTableDtoResponse,
  type SoftGrnDetailDtoResponse,
  type SoftGrnCreateDto,
  type SoftGrnUpdateDto,
  type SoftGrnCreateItemDto,
  type SoftGrnUpdateItemDto,
} from "./soft-grn.dto";
import {
  type SoftGrnCreateContextDomain,
  type SoftGrnUpdateContextDomain,
  type SoftGrnTableDomain,
  type SoftGrnDetailDomain,
  type SoftGrnTableResponseDomain,
  type SoftGrnDetailResponseDomain,
} from "./soft-grn.model";
import { type SoftGrnDetailUi, type SoftGrnTableUi } from "./soft-grn.ui";
import {
  type SoftGrnFormData,
  type SoftGrnFormSavedData,
  type SoftGrnItemFormData,
  DEFAULT_SOFT_GRN_FORM,
} from "./soft-grn.form";
import { assertMapped, formatDateISOToVN } from "@/utils";

function mapSoftGrnCreatedByDtoToDomain(dto: {
  userId: string;
  fullName: string;
}) {
  return {
    id: dto.userId,
    fullName: dto.fullName,
  };
}

const ITEM_CATEGORY_DTO_TO_DOMAIN: Record<ItemCategoryDto, ItemCategory> = {
  MATERIAL: "material",
  PRODUCT: "product",
  TEST_MATERIAL: "testMaterial",
  TEST_PRODUCT: "testProduct",
};

const ITEM_CATEGORY_DOMAIN_TO_DTO: Record<ItemCategory, ItemCategoryDto> = {
  material: "MATERIAL",
  product: "PRODUCT",
  testMaterial: "TEST_MATERIAL",
  testProduct: "TEST_PRODUCT",
};

export function mapSoftGrnTableDtoToDomain(
  dto: SoftGrnTableDto,
): SoftGrnTableDomain {
  return {
    id: dto.id,
    title: dto.title,
    createdAt: dto.createdAt,
    createdBy: mapSoftGrnCreatedByDtoToDomain(dto.createdBy),
    record: {
      id: dto.record.recordId,
      title: dto.record.recordTitle,
      itemCategory: ITEM_CATEGORY_DTO_TO_DOMAIN[dto.record.itemCategory],
      sketch: {
        id: dto.record.sketch.sketchId,
        name: dto.record.sketch.sketchName,
      },
      vendor: {
        id: dto.record.vendor.vendorId,
        name: dto.record.vendor.vendorName,
      },
    },
    replacementOrder: dto.replacementOrder
      ? {
          id: dto.replacementOrder.replacementOrderId,
          title: dto.replacementOrder.replacementOrderTitle,
        }
      : null,
    application: mapApplicationDtoToDomain(dto.application),
    qcCreated: dto.qcCreated,
    qcApproved: dto.qcApproved,
    roCreated: dto.roCreated,
    hardGrnCreated: dto.hardGrnCreated,
  };
}

export function mapSoftGrnDetailDtoToDomain(
  dto: SoftGrnDetailDto,
): SoftGrnDetailDomain {
  return {
    id: dto.id,
    title: dto.title,
    createdAt: dto.createdAt,
    createdBy: mapSoftGrnCreatedByDtoToDomain(dto.createdBy),
    record: {
      id: dto.record.recordId,
      title: dto.record.recordTitle,
      itemCategory: ITEM_CATEGORY_DTO_TO_DOMAIN[dto.record.itemCategory],
      sketch: {
        id: dto.record.sketch.sketchId,
        name: dto.record.sketch.sketchName,
      },
      vendor: {
        id: dto.record.vendor.vendorId,
        name: dto.record.vendor.vendorName,
      },
    },
    replacementOrder: dto.replacementOrder
      ? {
          id: dto.replacementOrder.replacementOrderId,
          title: dto.replacementOrder.replacementOrderTitle,
        }
      : null,
    items: (dto.items ?? []).map(mapSoftItemDtoToDetailDomain),
    application: mapApplicationDtoToDomain(dto.application),
  };
}

export function mapSoftGrnCreateContextDtoToDomain(
  dto: SoftGrnCreateContextDtoResponse,
): SoftGrnCreateContextDomain {
  return {
    records: (dto.recordList ?? []).map((record) => ({
      id: record.recordId,
      title: record.recordTitle,
      status: assertMapped(
        APPLICATION_STATUS_DTO_TO_DOMAIN[record.recordStatus],
        `Unknown soft-grn create-context record status: ${record.recordStatus}`,
      ),
      isSoftGrnCreated: record.isSoftGrnCreated,
    })),
    replacementOrders: (dto.replacementOrderList ?? []).map(
      (replacementOrder) => ({
        id: replacementOrder.replacementOrderId,
        title: replacementOrder.replacementOrderTitle,
        status: assertMapped(
          APPLICATION_STATUS_DTO_TO_DOMAIN[
            replacementOrder.replacementOrderStatus
          ],
          `Unknown soft-grn create-context replacement-order status: ${replacementOrder.replacementOrderStatus}`,
        ),
        isSoftGrnCreated: replacementOrder.isSoftGrnCreated,
      }),
    ),
    materialWarehouses: (dto.materialWarehouseList ?? []).map((warehouse) => ({
      id: warehouse.warehouseId,
      name: warehouse.warehouseName,
      warehouseType: assertMapped(
        WAREHOUSE_TYPE_DTO_TO_DOMAIN[warehouse.warehouseType],
        `Unknown soft-grn create-context material warehouse type: ${warehouse.warehouseType}`,
      ),
    })),
    productWarehouses: (dto.productWarehouseList ?? []).map((warehouse) => ({
      id: warehouse.warehouseId,
      name: warehouse.warehouseName,
      warehouseType: assertMapped(
        WAREHOUSE_TYPE_DTO_TO_DOMAIN[warehouse.warehouseType],
        `Unknown soft-grn create-context product warehouse type: ${warehouse.warehouseType}`,
      ),
    })),
    materials: (dto.materialList ?? []).map(mapItemTableDtoToDomain),
    products: (dto.productList ?? []).map(mapItemTableDtoToDomain),
  };
}

function mapSoftGrnItemDomainToForm(
  item: SoftGrnDetailDomain["items"][number],
): SoftGrnItemFormData {
  const normalizedItemId = item.itemId?.trim() ? item.itemId : null;

  return {
    itemId: normalizedItemId,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    unitPrice: item.unitPrice,
    warehouseId: item.warehouseId,
    itemCategory: item.itemCategory,
    fabricCategorySketchId: item.fabricCategorySketch?.id,
    sketchId: item.sketch?.id,
    fabricCategorySketch: item.fabricCategorySketch,
    sketch: item.sketch,
  };
}

export function mapSoftGrnDetailDomainToForm(
  softGrn: SoftGrnDetailDomain,
): SoftGrnFormData {
  return {
    title: softGrn.title,
    recordId: softGrn.record.id,
    replacementOrderId: undefined,
    items: softGrn.items.map(mapSoftGrnItemDomainToForm),
  };
}

export function mapSoftGrnUpdateContextDomainToFormData(
  context: SoftGrnUpdateContextDomain,
): SoftGrnFormData {
  const baseForm = mapSoftGrnDetailDomainToForm(context.softGrn);

  if (context.isMadeFromReplacementOrder) {
    if (!context.replacementOrder) {
      throw new Error(
        "Soft GRN update-context contract violation: replacementOrder is required when isMadeFromReplacementOrder is true",
      );
    }

    return {
      ...baseForm,
      recordId: "",
      replacementOrderId: context.replacementOrder.id,
    };
  }

  if (context.isMadeFromRecord && !context.record) {
    throw new Error(
      "Soft GRN update-context contract violation: record is required when isMadeFromRecord is true",
    );
  }

  return {
    ...baseForm,
    recordId: context.record?.id ?? baseForm.recordId,
    replacementOrderId: undefined,
  };
}

export function mapSoftGrnUpdateContextDtoToDomain(
  dto: SoftGrnUpdateContextDtoResponse,
): SoftGrnUpdateContextDomain {
  const isRecordSource = (dto.isMadeFromRecord ?? dto.madeFromRecord) === true;
  const isReplacementOrderSource =
    (dto.isMadeFromReplacementOrder ?? dto.madeFromReplacementOrder) === true;

  if (isRecordSource === isReplacementOrderSource) {
    throw new Error(
      "Soft GRN update-context contract violation: exactly one source flag must be true (isMadeFromRecord/isMadeFromReplacementOrder or madeFromRecord/madeFromReplacementOrder)",
    );
  }

  if (isRecordSource && (!dto.record || !dto.sketch)) {
    throw new Error(
      "Soft GRN update-context contract violation: record and sketch are required for record-based update context",
    );
  }

  if (isReplacementOrderSource && !dto.replacementOrder) {
    throw new Error(
      "Soft GRN update-context contract violation: replacementOrder is required for replacement-order-based update context",
    );
  }

  return {
    softGrn: mapSoftGrnDetailDtoToDomain(dto.softGrn),
    record: dto.record ? mapRecordDetailDtoToDomain(dto.record) : null,
    replacementOrder: dto.replacementOrder
      ? mapReplacementOrderDetailDtoToDomain(dto.replacementOrder)
      : null,
    sketch: dto.sketch ? mapSketchDetailResponseDtoToDomain(dto.sketch) : null,
    materialWarehouses: (dto.materialWarehouseList ?? []).map((warehouse) => ({
      id: warehouse.warehouseId,
      name: warehouse.warehouseName,
      warehouseType: assertMapped(
        WAREHOUSE_TYPE_DTO_TO_DOMAIN[warehouse.warehouseType],
        `Unknown soft-grn update-context material warehouse type: ${warehouse.warehouseType}`,
      ),
    })),
    productWarehouses: (dto.productWarehouseList ?? []).map((warehouse) => ({
      id: warehouse.warehouseId,
      name: warehouse.warehouseName,
      warehouseType: assertMapped(
        WAREHOUSE_TYPE_DTO_TO_DOMAIN[warehouse.warehouseType],
        `Unknown soft-grn update-context product warehouse type: ${warehouse.warehouseType}`,
      ),
    })),
    materials: (dto.materialList ?? []).map(mapItemTableDtoToDomain),
    products: (dto.productList ?? []).map(mapItemTableDtoToDomain),
    isMadeFromRecord: isRecordSource,
    isMadeFromReplacementOrder: isReplacementOrderSource,
  };
}

export function mapSoftGrnTableDtoResponseToDomain(
  dto: SoftGrnTableDtoResponse,
): SoftGrnTableResponseDomain {
  return {
    softGrnList: dto.softGrnList.map(mapSoftGrnTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapSoftGrnDetailDtoResponseToDomain(
  dto: SoftGrnDetailDtoResponse,
): SoftGrnDetailResponseDomain {
  return {
    softGrn: mapSoftGrnDetailDtoToDomain(dto.softGrn),
    sketch: dto.sketch ? mapSketchDetailResponseDtoToDomain(dto.sketch) : null,
    currentStep: dto.currentStep,
    needReview: dto.needReview,
    perms: dto.perms,
  };
}

export function mapSoftGrnDetailDomainToUi(
  softGrn: SoftGrnDetailDomain,
): SoftGrnDetailUi {
  return {
    id: softGrn.id,
    title: softGrn.title,
    createdAt: formatDateISOToVN(softGrn.createdAt),
    createdBy: softGrn.createdBy,
    record: {
      id: softGrn.record.id,
      title: softGrn.record.title,
      itemCategory: ITEM_CATEGORY_UI[softGrn.record.itemCategory],
      sketch: softGrn.record.sketch,
      vendor: softGrn.record.vendor,
    },
    replacementOrder: softGrn.replacementOrder,
    items: softGrn.items.map(mapSoftItemDetailDomainToUi),
    application: mapApplicationDomainToUi(softGrn.application),
  };
}

export function mapSoftGrnTableDomainToUi(
  softGrn: SoftGrnTableDomain,
): SoftGrnTableUi {
  const itemCategory = ITEM_CATEGORY_UI[softGrn.record.itemCategory];
  const status = APPLICATION_STATUS_DOMAIN_TO_UI[softGrn.application.status];
  const approvalStep = getDisplayApprovalStepNo(softGrn.application.approvals);

  return {
    id: softGrn.id,
    title: softGrn.title,
    createdAt: softGrn.createdAt,
    createdBy: softGrn.createdBy,
    recordTitle: softGrn.record.title,
    itemCategory,
    creatorName: softGrn.createdBy.fullName,
    status,
    approvalStep,
    record: {
      id: softGrn.record.id,
      title: softGrn.record.title,
      itemCategory,
      sketch: softGrn.record.sketch,
      vendor: softGrn.record.vendor,
    },
    replacementOrder: softGrn.replacementOrder,
    application: softGrn.application,
  };
}

export function mapSoftGrnFormDataToCreateDto(
  data: SoftGrnFormData,
): SoftGrnCreateDto {
  const recordId = data.recordId?.trim();
  if (!recordId) {
    throw new Error(
      "Soft GRN form contract violation: recordId must be resolved before mapping create DTO",
    );
  }

  return {
    title: data.title,
    recordId,
    replacementOrderId: data.replacementOrderId?.trim()
      ? data.replacementOrderId.trim()
      : undefined,
    items: data.items.map(
      (item): SoftGrnCreateItemDto => ({
        itemId: typeof item.itemId === "string" ? item.itemId : undefined,
        code: item.code,
        name: item.name,
        skuCode: item.skuCode,
        importedQuantity: item.importedQuantity,
        unitPrice: item.unitPrice,
        warehouseId: item.warehouseId,
        itemCategory: ITEM_CATEGORY_DOMAIN_TO_DTO[item.itemCategory],
        fabricCategorySketchId: isItemMaterialCategory(item.itemCategory)
          ? item.fabricCategorySketchId
          : undefined,
        sketchId: isItemProductCategory(item.itemCategory)
          ? item.sketchId
          : undefined,
      }),
    ),
  };
}

export function mapSoftGrnFormDataToUpdateDto(
  data: SoftGrnFormData,
): SoftGrnUpdateDto {
  return {
    title: data.title,
    items: data.items.map(
      (item): SoftGrnUpdateItemDto => ({
        itemId: typeof item.itemId === "string" ? item.itemId : undefined,
        code: item.code,
        name: item.name,
        skuCode: item.skuCode,
        importedQuantity: item.importedQuantity,
        unitPrice: item.unitPrice,
        warehouseId: item.warehouseId,
        itemCategory: ITEM_CATEGORY_DOMAIN_TO_DTO[item.itemCategory],
        fabricCategorySketchId: isItemMaterialCategory(item.itemCategory)
          ? item.fabricCategorySketchId
          : undefined,
        sketchId: isItemProductCategory(item.itemCategory)
          ? item.sketchId
          : undefined,
      }),
    ),
  };
}

/** FormData -> SavedData (shallow fields only, items excluded) */
export function mapSoftGrnFormToSavedData(
  form: SoftGrnFormData,
): SoftGrnFormSavedData {
  return {
    title: form.title,
    recordId: form.recordId,
    replacementOrderId: form.replacementOrderId,
  };
}

/** SavedData -> FormData (items default to []) */
export function mapSoftGrnSavedFormToData(
  saved: SoftGrnFormSavedData,
): SoftGrnFormData {
  return {
    ...DEFAULT_SOFT_GRN_FORM,
    title: saved.title,
    recordId: saved.recordId,
    replacementOrderId: saved.replacementOrderId,
  };
}
