import { ITEM_CATEGORY_UI, ITEM_CATEGORY_DTO_TO_DOMAIN } from "@/entities/item";
import {
  type ItemOutboundDto,
  type ItemOutboundExportDto,
  type ItemOutboundCreateDto,
} from "./item-outbound.dto";
import { type ItemOutbound } from "./item-outbound.model";
import { type ItemOutboundRow } from "./item-outbound.row";
import { type ItemOutboundUi } from "./item-outbound.ui";
import { type ItemOutboundExportDomain } from "./item-outbound.export";

/* DTO -> Domain */
export function mapItemOutboundDtoToDomain(dto: ItemOutboundDto): ItemOutbound {
  return {
    id: dto.id,
    itemId: dto.item?.itemId,
    image: dto.item?.imageUrl,
    code: dto.item?.code,
    name: dto.item?.name,
    skuCode: dto.item?.skuCode,
    itemCategory: dto.item
      ? ITEM_CATEGORY_DTO_TO_DOMAIN[dto.item.itemCategory]
      : undefined,
    warehouseId: dto.item?.warehouse.warehouseId,
    warehouseName: dto.item?.warehouse.warehouseName,
    outboundNoteId: dto.outboundNote?.outboundNoteId,
    outboundNoteTitle: dto.outboundNote?.title,
    oldQuantity: dto.oldQuantity,
    exportedQuantity: dto.exportedQuantity,
  };
}

/* Domain -> UI */
export function mapItemOutboundDomainToUi(item: ItemOutbound): ItemOutboundUi {
  return {
    id: item.id,
    itemId: item.itemId,
    imageUrl: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    itemCategory: item.itemCategory
      ? ITEM_CATEGORY_UI[item.itemCategory]
      : undefined,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    outboundNoteId: item.outboundNoteId,
    outboundNoteTitle: item.outboundNoteTitle,
    oldQuantity: item.oldQuantity,
    exportedQuantity: item.exportedQuantity,
  };
}

/* Domain -> Row */
export function mapItemOutboundDomainToRow(
  item: ItemOutbound,
): ItemOutboundRow {
  return {
    itemId: item.itemId ?? "",
    exportedQuantity: item.exportedQuantity,
  };
}

/* Row -> CreateDto */
export function mapItemOutboundRowToCreateDto(
  row: ItemOutboundRow,
): ItemOutboundCreateDto {
  return {
    itemId: row.itemId,
    exportedQuantity: row.exportedQuantity,
  };
}

/* Export DTO -> Domain */
export function mapItemOutboundExportDtoToDomain(
  dto: ItemOutboundExportDto,
): ItemOutboundExportDomain {
  const domainCategory = dto.item
    ? ITEM_CATEGORY_DTO_TO_DOMAIN[dto.item.itemCategory]
    : undefined;

  return {
    id: dto.id,
    itemId: dto.item?.itemId,
    image: dto.item?.imageUrl,
    code: dto.item?.code,
    name: dto.item?.name,
    skuCode: dto.item?.skuCode,
    exportedQuantity: dto.exportedQuantity,
    warehouseId: dto.item?.warehouse.warehouseId,
    warehouseName: dto.item?.warehouse.warehouseName,
    outboundNoteTitle: dto.outboundNote?.title,
    itemCategory: domainCategory ? ITEM_CATEGORY_UI[domainCategory] : undefined,
  };
}
