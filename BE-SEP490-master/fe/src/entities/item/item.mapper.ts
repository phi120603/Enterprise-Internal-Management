import { assertMapped, formatDateISOToVN, formatVnd } from "@/utils";
import {
  VENDOR_TYPE_DTO_TO_DOMAIN,
  VENDOR_TYPE_DOMAIN_TO_UI,
} from "@/entities/vendor";
import {
  type ItemDetailDto,
  type ItemDetailDtoResponse,
  type ItemExportDto,
  type ItemOutboundDto,
  type ItemStatusDto,
  type ItemTableDto,
  type ItemTableDtoResponse,
  type ItemUpdateContextDtoResponse,
  type ItemUpdateDto,
  type ItemVendorSourceDto,
} from "./item.dto";
import { type ItemFormData, type ItemFormSavedData } from "./item.form";
import {
  type ItemDetailDomain,
  type ItemDetailResponseDomain,
  type ItemOutboundDomain,
  type ItemTableDomain,
  type ItemTableResponseDomain,
  type ItemUpdateContextDomain,
  type ItemVendorSourceDomain,
} from "./item.model";
import { ITEM_CATEGORY_DTO_TO_DOMAIN } from "./item.type.map";
import { ITEM_STATUS_DTO_TO_DOMAIN } from "./item.status.map";
import {
  ITEM_CATEGORY_UI,
  ITEM_STATUS_UI,
  type ItemDetailUi,
  type ItemOutboundUi,
  type ItemTableUi,
  type ItemVendorSourceUi,
} from "./item.ui";
import { type ItemExportDomain } from "./item.export";

type ItemDtoWithStatus = {
  itemStatus: ItemStatusDto;
};

/* Vendor Source helpers */
function mapItemVendorSourceDtoToDomain(
  dto: ItemVendorSourceDto,
): ItemVendorSourceDomain {
  return {
    vendor: {
      vendorId: String(dto.vendor.vendorId),
      vendorName: dto.vendor.vendorName,
      vendorType: assertMapped(
        VENDOR_TYPE_DTO_TO_DOMAIN[dto.vendor.vendorType],
        `Unknown vendor type from DTO: ${dto.vendor.vendorType}`,
      ),
    },
    price: dto.price,
    importedQuantity: dto.importedQuantity,
    deliveryDate: dto.deliveryDate,
  };
}

function mapItemOutboundDtoToDomain(dto: ItemOutboundDto): ItemOutboundDomain {
  return {
    outboundNote: {
      outboundNoteId: dto.outboundNote.outboundNoteId,
      outboundNoteTitle: dto.outboundNote.outboundNoteTitle,
    },
    exportQuantity: dto.exportQuantity,
    createdAt: dto.createAt,
  };
}

function mapItemOutboundDomainToUi(
  outbound: ItemOutboundDomain,
): ItemOutboundUi {
  return {
    outboundNote: {
      outboundNoteId: outbound.outboundNote.outboundNoteId,
      outboundNoteTitle: outbound.outboundNote.outboundNoteTitle,
    },
    exportQuantity: outbound.exportQuantity,
    createdAt: formatDateISOToVN(outbound.createdAt),
  };
}

function mapItemVendorSourceDomainToUi(
  source: ItemVendorSourceDomain,
): ItemVendorSourceUi {
  return {
    vendor: {
      vendorId: source.vendor.vendorId,
      vendorName: source.vendor.vendorName,
      vendorType: assertMapped(
        VENDOR_TYPE_DOMAIN_TO_UI[source.vendor.vendorType],
        `Unknown vendor type: ${source.vendor.vendorType}`,
      ),
    },
    price: formatVnd(source.price),
    importedQuantity: source.importedQuantity,
    deliveryDate: formatDateISOToVN(source.deliveryDate),
  };
}

/* DTO -> Domain */
export function mapItemTableDtoToDomain(dto: ItemTableDto): ItemTableDomain {
  const itemStatus = (dto as unknown as ItemDtoWithStatus).itemStatus;

  return {
    id: dto.id,
    image: dto.imageUrl,
    code: dto.code,
    name: dto.name,
    skuCode: dto.skuCode,
    quantity: dto.quantity,
    sampleQuantity: dto.sampleQuantity,
    weightedAverage: dto.weightedAverage,
    warehouseId: dto.warehouse.warehouseId,
    warehouseName: dto.warehouse.warehouseName,
    itemCategory: assertMapped(
      ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
      `Unknown item category from DTO: ${dto.itemCategory}`,
    ),
    itemStatus: assertMapped(
      ITEM_STATUS_DTO_TO_DOMAIN[itemStatus],
      `Unknown item status from DTO: ${itemStatus}`,
    ),
    lastUpdated: dto.lastUpdatedAt,
  };
}

export function mapItemDetailDtoToDomain(dto: ItemDetailDto): ItemDetailDomain {
  const itemStatus = (dto as unknown as ItemDtoWithStatus).itemStatus;

  return {
    id: dto.id,
    image: dto.imageUrl,
    code: dto.code,
    name: dto.name,
    skuCode: dto.skuCode,
    quantity: dto.quantity,
    sampleQuantity: dto.sampleQuantity,
    weightedAverage: dto.weightedAverage,
    warehouseId: dto.warehouse.warehouseId,
    warehouseName: dto.warehouse.warehouseName,
    itemCategory: assertMapped(
      ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
      `Unknown item category from DTO: ${dto.itemCategory}`,
    ),
    itemStatus: assertMapped(
      ITEM_STATUS_DTO_TO_DOMAIN[itemStatus],
      `Unknown item status from DTO: ${itemStatus}`,
    ),
    lastUpdated: dto.lastUpdatedAt,
    description: dto.actualDescription ?? "",
    vendorSources: dto.vendorSources.map(mapItemVendorSourceDtoToDomain),
    sampleVendorSources: dto.sampleVendorSources.map(
      mapItemVendorSourceDtoToDomain,
    ),
    itemOutbounds: dto.itemOutboundResponses.map(mapItemOutboundDtoToDomain),
    sampleItemOutbounds: dto.sampleItemOutboundResponses.map(
      mapItemOutboundDtoToDomain,
    ),
  };
}

export function mapItemTableResponseDtoToDomain(
  dto: ItemTableDtoResponse,
): ItemTableResponseDomain {
  const rows = dto.page.items ?? [];

  return {
    page: {
      items: rows.map(mapItemTableDtoToDomain),
      total: Number(dto.page.total ?? rows.length),
    },
    perms: dto.perms,
  };
}

export function mapItemDetailResponseDtoToDomain(
  dto: ItemDetailDtoResponse,
): ItemDetailResponseDomain {
  return {
    item: mapItemDetailDtoToDomain(dto.item),
    perms: dto.perms,
  };
}

export function mapItemUpdateContextDtoToDomain(
  dto: ItemUpdateContextDtoResponse,
): ItemUpdateContextDomain {
  return {
    item: mapItemDetailDtoToDomain(dto.item),
  };
}

/* Domain -> UI */
export function mapItemTableDomainToUi(item: ItemTableDomain): ItemTableUi {
  const formattedLastUpdated = formatDateISOToVN(item.lastUpdated);

  return {
    id: item.id,
    imageUrl: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    quantity: item.quantity,
    sampleQuantity: item.sampleQuantity,
    weightedAverage: formatVnd(item.weightedAverage),
    weightedAverageValue: item.weightedAverage,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: assertMapped(
      ITEM_CATEGORY_UI[item.itemCategory],
      `Unknown item category to UI: ${item.itemCategory}`,
    ),
    itemStatus: assertMapped(
      ITEM_STATUS_UI[item.itemStatus],
      `Unknown item status to UI: ${item.itemStatus}`,
    ),
    lastUpdated: formattedLastUpdated,
    lastUpdatedAt: formattedLastUpdated,
  };
}

export function mapItemDetailDomainToUi(item: ItemDetailDomain): ItemDetailUi {
  const formattedLastUpdated = formatDateISOToVN(item.lastUpdated);

  return {
    id: item.id,
    imageUrl: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    quantity: item.quantity,
    sampleQuantity: item.sampleQuantity,
    weightedAverage: formatVnd(item.weightedAverage),
    weightedAverageValue: item.weightedAverage,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: assertMapped(
      ITEM_CATEGORY_UI[item.itemCategory],
      `Unknown item category to UI: ${item.itemCategory}`,
    ),
    itemStatus: assertMapped(
      ITEM_STATUS_UI[item.itemStatus],
      `Unknown item status to UI: ${item.itemStatus}`,
    ),
    lastUpdated: formattedLastUpdated,
    lastUpdatedAt: formattedLastUpdated,
    description: item.description,
    vendorSources: item.vendorSources.map(mapItemVendorSourceDomainToUi),
    itemOutbounds: item.itemOutbounds.map(mapItemOutboundDomainToUi),
  };
}

/* Domain -> Form */
export function mapItemDomainToForm(_item: ItemDetailDomain): ItemFormData {
  return {
    code: _item.code,
    name: _item.name,
    skuCode: _item.skuCode,
    description: _item.description ?? "",
  };
}

export function mapItemFormToUpdateDto(data: ItemFormData): ItemUpdateDto {
  return {
    code: data.code,
    name: data.name,
    skuCode: data.skuCode,
    actualDescription: data.description,
  };
}

/* Export DTO -> Domain */
export function mapItemExportDtoToDomain(dto: ItemExportDto): ItemExportDomain {
  const itemStatus = (dto as unknown as ItemDtoWithStatus).itemStatus;

  const domainCategory = assertMapped(
    ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
    `Unknown item category from DTO: ${dto.itemCategory}`,
  );

  const domainStatus = assertMapped(
    ITEM_STATUS_DTO_TO_DOMAIN[itemStatus],
    `Unknown item status from DTO: ${itemStatus}`,
  );

  return {
    id: dto.id,
    image: dto.imageUrl,
    code: dto.code,
    name: dto.name,
    skuCode: dto.skuCode,
    quantity: dto.quantity,
    sampleQuantity: dto.sampleQuantity,
    warehouseId: dto.warehouse.warehouseId,
    warehouseName: dto.warehouse.warehouseName,
    itemCategory: assertMapped(
      ITEM_CATEGORY_UI[domainCategory],
      `Unknown item category to UI: ${domainCategory}`,
    ),
    itemStatus: assertMapped(
      ITEM_STATUS_UI[domainStatus],
      `Unknown item status to UI: ${domainStatus}`,
    ),
    lastUpdated: dto.lastUpdatedAt,
  };
}

/* FormData <-> SavedData */
export function mapItemFormToSavedData(form: ItemFormData): ItemFormSavedData {
  return {
    code: form.code,
    name: form.name,
    skuCode: form.skuCode,
    description: form.description,
  };
}

export function mapItemSavedFormToData(saved: ItemFormSavedData): ItemFormData {
  return { ...saved };
}
