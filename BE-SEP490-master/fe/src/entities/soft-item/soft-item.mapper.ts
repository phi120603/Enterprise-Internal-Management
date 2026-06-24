import { assertMapped } from "@/utils";
import {
  type SoftItemCreateDto,
  type SoftItemDto,
  type SoftItemExportDto,
  type SoftItemUpdateDto,
} from "./soft-item.dto";
import { type SoftItemRow } from "./soft-item.row";
import {
  type SoftItem,
  type SoftItemFabricCategorySketch,
  type SoftItemSketch,
} from "./soft-item.model";
import {
  SOFT_ITEM_CATEGORY_DOMAIN_TO_DTO,
  SOFT_ITEM_CATEGORY_DTO_TO_DOMAIN,
} from "./soft-item.type.map";
import {
  SOFT_ITEM_CATEGORY_UI,
  type SoftItemFabricCategorySketchUi,
  type SoftItemSketchUi,
  type SoftItemUi,
} from "./soft-item.ui";
import { type SoftItemExportDomain } from "./soft-item.export";

/** QC lưu metadata trong note dạng JSON; nếu BE chưa tách imp/pass/fail thì bổ sung từ JSON. */
function enrichSoftItemDtoFromQcNoteJson(dto: SoftItemDto): SoftItemDto {
  const raw = dto.note?.trim() ?? "";
  if (!raw.startsWith("{")) {
    return dto;
  }
  try {
    const meta = JSON.parse(raw) as Record<string, unknown>;
    const imp = pickNum(meta.imp);
    const pass = pickNum(meta.pass);
    const fail = pickNum(meta.fail);
    const unote = typeof meta.unote === "string" ? meta.unote : "";
    if (imp == null && pass == null && fail == null) {
      return dto;
    }
    return {
      ...dto,
      importedQuantity: imp ?? dto.importedQuantity,
      passedQuantity: pass ?? dto.passedQuantity,
      failedQuantity: fail ?? dto.failedQuantity,
      note: unote !== "" ? unote : dto.note,
    };
  } catch {
    return dto;
  }
}

function pickNum(v: unknown): number | undefined {
  return typeof v === "number" && Number.isFinite(v) ? v : undefined;
}

function getDtoItemId(dto: SoftItemDto): string {
  return dto.itemId ?? "";
}

function mapDtoSketchToDomain(
  sketch: SoftItemDto["sketch"],
): SoftItemSketch | undefined {
  if (!sketch) return undefined;

  return {
    id: sketch.sketchId,
    name: sketch.sketchName,
    qualify: sketch.sketchQualify,
  };
}

function mapDtoFabricCategorySketchToDomain(
  fabricCategorySketch: SoftItemDto["fabricCategorySketch"],
): SoftItemFabricCategorySketch | undefined {
  if (!fabricCategorySketch) return undefined;

  return {
    id: fabricCategorySketch.fabricCategoryId,
    name: fabricCategorySketch.fabricCategoryName,
    qualify: fabricCategorySketch.fabricCategoryQualify,
  };
}

function mapDomainSketchToUi(
  sketch: SoftItem["sketch"],
): SoftItemSketchUi | undefined {
  if (!sketch) return undefined;

  return {
    id: sketch.id,
    name: sketch.name,
    qualify: sketch.qualify,
  };
}

function mapDomainFabricCategorySketchToUi(
  fabricCategorySketch: SoftItem["fabricCategorySketch"],
): SoftItemFabricCategorySketchUi | undefined {
  if (!fabricCategorySketch) return undefined;

  return {
    id: fabricCategorySketch.id,
    name: fabricCategorySketch.name,
    qualify: fabricCategorySketch.qualify,
  };
}

/* DTO -> Domain */
export function mapSoftItemDtoToTableDomain(dto: SoftItemDto): SoftItem {
  const d = enrichSoftItemDtoFromQcNoteJson(dto);
  return {
    itemId: getDtoItemId(d),
    image: d.imageUrl,
    code: d.code,
    name: d.name,
    skuCode: d.skuCode,
    importedQuantity: d.importedQuantity,
    passedQuantity: d.passedQuantity,
    failedQuantity: d.failedQuantity,
    unitPrice: d.unitPrice ?? 0,
    warehouseId: d.warehouse.warehouseId,
    warehouseName: d.warehouse.warehouseName,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_DTO_TO_DOMAIN[d.itemCategory],
      `Unknown soft item category from DTO: ${d.itemCategory}`,
    ),
    note: d.note,
    fabricCategorySketch: mapDtoFabricCategorySketchToDomain(
      d.fabricCategorySketch,
    ),
    sketch: mapDtoSketchToDomain(d.sketch),
  };
}

export function mapSoftItemDtoToDetailDomain(dto: SoftItemDto): SoftItem {
  const d = enrichSoftItemDtoFromQcNoteJson(dto);
  return {
    itemId: getDtoItemId(d),
    image: d.imageUrl,
    code: d.code,
    name: d.name,
    skuCode: d.skuCode,
    importedQuantity: d.importedQuantity,
    passedQuantity: d.passedQuantity,
    failedQuantity: d.failedQuantity,
    unitPrice: d.unitPrice ?? 0,
    warehouseId: d.warehouse.warehouseId,
    warehouseName: d.warehouse.warehouseName,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_DTO_TO_DOMAIN[d.itemCategory],
      `Unknown soft item category from DTO: ${d.itemCategory}`,
    ),
    note: d.note,
    fabricCategorySketch: mapDtoFabricCategorySketchToDomain(
      d.fabricCategorySketch,
    ),
    sketch: mapDtoSketchToDomain(d.sketch),
  };
}

/* Domain -> UI */
export function mapSoftItemTableDomainToUi(item: SoftItem): SoftItemUi {
  return {
    itemId: item.itemId,
    imageUrl: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    passedQuantity: item.passedQuantity,
    failedQuantity: item.failedQuantity,
    unitPrice: item.unitPrice,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_UI[item.itemCategory],
      `Unknown soft item category to UI: ${item.itemCategory}`,
    ),
    note: item.note,
    fabricCategorySketch: mapDomainFabricCategorySketchToUi(
      item.fabricCategorySketch,
    ),
    sketch: mapDomainSketchToUi(item.sketch),
  };
}

export function mapSoftItemDetailDomainToUi(item: SoftItem): SoftItemUi {
  return {
    itemId: item.itemId,
    imageUrl: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    passedQuantity: item.passedQuantity,
    failedQuantity: item.failedQuantity,
    unitPrice: item.unitPrice,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_UI[item.itemCategory],
      `Unknown soft item category to UI: ${item.itemCategory}`,
    ),
    note: item.note,
    fabricCategorySketch: mapDomainFabricCategorySketchToUi(
      item.fabricCategorySketch,
    ),
    sketch: mapDomainSketchToUi(item.sketch),
  };
}

/* Domain -> Row */
export function mapSoftItemDomainToRow(item: SoftItem): SoftItemRow {
  return {
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    unitPrice: item.unitPrice,
    passedQuantity: item.passedQuantity,
    failedQuantity: item.failedQuantity,
    warehouseId: item.warehouseId,
    itemCategory: item.itemCategory,
    note: item.note,
    fabricCategorySketchId: item.fabricCategorySketch?.id,
    sketchId: item.sketch?.id,
  };
}

/* Row -> DTO */
export function mapSoftItemRowToCreateDto(
  data: SoftItemRow,
): SoftItemCreateDto {
  return {
    itemId: data.itemId,
    code: data.code,
    name: data.name,
    skuCode: data.skuCode,
    importedQuantity: data.importedQuantity,
    passedQuantity: data.passedQuantity,
    failedQuantity: data.failedQuantity,
    unitPrice: data.unitPrice,
    note: data.note,
    warehouseId: data.warehouseId,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_DOMAIN_TO_DTO[data.itemCategory],
      `Unknown soft item category to DTO: ${data.itemCategory}`,
    ),
    fabricCategorySketchId: data.fabricCategorySketchId,
    sketchId: data.sketchId,
  };
}

export function mapSoftItemRowToUpdateDto(
  data: SoftItemRow,
): SoftItemUpdateDto {
  return {
    itemId: data.itemId,
    code: data.code,
    name: data.name,
    skuCode: data.skuCode,
    importedQuantity: data.importedQuantity,
    passedQuantity: data.passedQuantity,
    failedQuantity: data.failedQuantity,
    unitPrice: data.unitPrice,
    note: data.note,
    warehouseId: data.warehouseId,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_DOMAIN_TO_DTO[data.itemCategory],
      `Unknown soft item category to DTO: ${data.itemCategory}`,
    ),
    fabricCategorySketchId: data.fabricCategorySketchId,
    sketchId: data.sketchId,
  };
}

/* Export DTO -> Domain */
export function mapSoftItemExportDtoToDomain(
  dto: SoftItemExportDto,
): SoftItemExportDomain {
  const domainCategory = assertMapped(
    SOFT_ITEM_CATEGORY_DTO_TO_DOMAIN[dto.itemCategory],
    `Unknown soft item category from DTO: ${dto.itemCategory}`,
  );

  return {
    itemId: getDtoItemId(dto),
    image: dto.imageUrl,
    code: dto.code,
    name: dto.name,
    skuCode: dto.skuCode,
    importedQuantity: dto.importedQuantity,
    passedQuantity: dto.passedQuantity,
    failedQuantity: dto.failedQuantity,
    warehouseId: dto.warehouse.warehouseId,
    warehouseName: dto.warehouse.warehouseName,
    itemCategory: assertMapped(
      SOFT_ITEM_CATEGORY_UI[domainCategory],
      `Unknown soft item category to UI: ${domainCategory}`,
    ),
  };
}
