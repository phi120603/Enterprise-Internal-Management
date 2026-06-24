import {
  type FabricBulkCreateDto,
  type FabricCreateDto,
  type FabricDetailDto,
  type FabricExportDto,
  type FabricTableDto,
  type FabricUpdateDto,
  type FabricTableDtoResponse,
  type FabricDetailDtoResponse,
  type FabricCreateContextDtoResponse,
  type FabricUpdateContextDtoResponse,
} from "./fabric.dto";
import { type FabricExportDomain } from "./fabric.export";
import { type FabricFormData, type FabricFormSavedData } from "./fabric.form";
import { type FabricImportFileRow } from "./fabric.import";
import {
  type FabricDetailDomain,
  type FabricTableDomain,
  type FabricTableResponseDomain,
  type FabricDetailResponseDomain,
  type FabricCreateContextDomain,
  type FabricUpdateContextDomain,
} from "./fabric.model";
import { type FabricRow } from "./fabric.row";
import {
  type FabricDetailUi,
  type FabricTableUi,
  type FabricTableResponseUi,
  type FabricDetailResponseUi,
} from "./fabric.ui";

/* DTO -> Domain */
export function mapFabricTableDtoToDomain(
  dto: FabricTableDto,
): FabricTableDomain {
  return {
    id: dto.id,
    name: dto.fabricCategoryName,
    code: dto.fabricCategoryCode,
    material: dto.material,
    note: dto.note,
    fabricCategorySketches: (dto.technicalSketchFabrics ?? []).map((d) => ({
      id: d.technicalSketchId,
      name: d.technicalSketchName,
      unit: d.unit,
      quantity: d.quantity,
      note: d.note,
    })),
  };
}

export function mapFabricDetailDtoToDomain(
  dto: FabricDetailDto,
): FabricDetailDomain {
  return {
    id: dto.id,
    name: dto.fabricCategoryName,
    code: dto.fabricCategoryCode,
    material: dto.material,
    note: dto.note,
    fabricCategorySketches: (dto.technicalSketchFabrics ?? []).map((d) => ({
      id: d.technicalSketchId,
      name: d.technicalSketchName,
      unit: d.unit,
      quantity: d.quantity,
      note: d.note,
    })),
  };
}

export function mapFabricTableResponseDtoToDomain(
  dto: FabricTableDtoResponse,
): FabricTableResponseDomain {
  return {
    fabricCategoryList: dto.fabricCategoryList.map(mapFabricTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapFabricDetailResponseDtoToDomain(
  dto: FabricDetailDtoResponse,
): FabricDetailResponseDomain {
  const perms = dto.perms as {
    canUpdateFabric: boolean;
    canViewTechnicalSketchDetail?: boolean;
  };

  return {
    fabricCategory: mapFabricDetailDtoToDomain(dto.fabricCategory),
    perms: {
      canUpdateFabric: perms.canUpdateFabric,
      canViewSketchDetail: perms.canViewTechnicalSketchDetail ?? false,
    },
  };
}

/* Domain -> UI */
export function mapFabricTableDomainToUi(
  fabric: FabricTableDomain,
): FabricTableUi {
  return {
    id: fabric.id,
    name: fabric.name,
    code: fabric.code,
    material: fabric.material,
    note: fabric.note,
    fabricCategorySketches: fabric.fabricCategorySketches.map((d) => ({
      id: d.id,
      name: d.name,
      unit: d.unit,
      quantity: d.quantity,
      note: d.note,
    })),
  };
}

export function mapFabricDetailDomainToUi(
  fabric: FabricDetailDomain,
): FabricDetailUi {
  return {
    id: fabric.id,
    name: fabric.name,
    code: fabric.code,
    material: fabric.material,
    note: fabric.note,
    fabricCategorySketches: fabric.fabricCategorySketches.map((d) => ({
      id: d.id,
      name: d.name,
      unit: d.unit,
      quantity: d.quantity,
      note: d.note,
    })),
  };
}

export function mapFabricTableResponseDomainToUi(
  response: FabricTableResponseDomain,
): FabricTableResponseUi {
  return {
    fabricCategoryList: response.fabricCategoryList.map(
      mapFabricTableDomainToUi,
    ),
    perms: response.perms,
  };
}

export function mapFabricDetailResponseDomainToUi(
  response: FabricDetailResponseDomain,
): FabricDetailResponseUi {
  return {
    fabricCategory: mapFabricDetailDomainToUi(response.fabricCategory),
    perms: response.perms,
  };
}

/* Domain -> FormData */
export function mapFabricDomainToForm(
  fabric: FabricDetailDomain,
): FabricFormData {
  return {
    name: fabric.name,
    code: fabric.code,
    material: fabric.material,
    note: fabric.note,
  };
}

/* FormData -> DTO */
export function mapFabricFormToCreateDto(
  data: FabricFormData,
): FabricCreateDto {
  return {
    fabricCategoryName: data.name,
    fabricCategoryCode: data.code,
    material: data.material,
    note: data.note,
  };
}

export function mapFabricFormToUpdateDto(
  data: FabricFormData,
): FabricUpdateDto {
  return {
    fabricCategoryName: data.name,
    fabricCategoryCode: data.code,
    material: data.material,
    note: data.note,
  };
}

/* DTO -> Domain (Export) */
export function mapFabricExportDtoToDomain(
  dto: FabricExportDto,
): FabricExportDomain {
  return {
    id: dto.id,
    name: dto.fabricCategoryName,
    code: dto.fabricCategoryCode,
    material: dto.material,
    note: dto.note,
  };
}

/* Import DTO -> Domain */
export function mapFabricRowToBulkCreateDto(
  fabric: FabricRow,
): FabricBulkCreateDto {
  return {
    fabricCategoryName: fabric.name,
    fabricCategoryCode: fabric.code,
    material: fabric.material,
    note: fabric.note,
  };
}

export function mapFabricImportFileRowToRow(
  row: FabricImportFileRow,
): FabricRow {
  return {
    ...row,
  };
}

/* FormData <-> SavedData */
export function mapFabricFormToSavedData(
  form: FabricFormData,
): FabricFormSavedData {
  return {
    name: form.name,
    code: form.code,
    material: form.material,
    note: form.note,
  };
}

export function mapFabricSavedFormToData(
  saved: FabricFormSavedData,
): FabricFormData {
  return {
    name: saved.name,
    code: saved.code,
    material: saved.material,
    note: saved.note,
  };
}

/* DTO -> Domain (Context) */
export function mapFabricCreateContextDtoToDomain(
  _dto: FabricCreateContextDtoResponse,
): FabricCreateContextDomain {
  return {};
}

export function mapFabricUpdateContextDtoToDomain(
  dto: FabricUpdateContextDtoResponse,
): FabricUpdateContextDomain {
  return {
    fabric: mapFabricDetailDtoToDomain(dto.fabric),
  };
}
