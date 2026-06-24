import {
  type UncBulkCreateDto,
  type UncTableDto,
  type UncDetailDto,
  type UncCreateDto,
  type UncExportDto,
  type UncUpdateDto,
} from "./unc.dto";
import { type UncDetailDomain, type UncTableDomain } from "./unc.model";
import { type UncTableUi, type UncDetailUi } from "./unc.ui";
import { type UncFormData, type UncFormSavedData } from "./unc.form";
import { formatDateISOToVN, formatVnd } from "@/utils";
import { type UncExportDomain } from "./unc.export";
import { type UncImportFileRow } from "./unc.import";
import { type UncRow } from "./unc.row";

/* DTO → Domain */
export function mapUncTableDtoToDomain(dto: UncTableDto): UncTableDomain {
  return {
    id: dto.id,
    code: dto.uncCode,
    createdDate: dto.createdAt,
    amount: dto.amount,
    processedDate: dto.processedDate,
  };
}

export function mapUncDetailDtoToDomain(dto: UncDetailDto): UncDetailDomain {
  return {
    id: dto.id,
    code: dto.uncCode,
    createdDate: dto.createdAt,
    amount: dto.amount,
    processedDate: dto.processedDate,
  };
}

/* Domain → UI */
export function mapUncTableDomainToUi(unc: UncTableDomain): UncTableUi {
  return {
    id: unc.id,
    uncCode: unc.code,
    createdAt: formatDateISOToVN(unc.createdDate),
    amount: formatVnd(unc.amount),
    processedDate: formatDateISOToVN(unc.processedDate),
  };
}

export function mapUncDetailDomainToUi(unc: UncDetailDomain): UncDetailUi {
  return {
    id: unc.id,
    uncCode: unc.code,
    createdAt: formatDateISOToVN(unc.createdDate),
    amount: formatVnd(unc.amount),
    processedDate: formatDateISOToVN(unc.processedDate),
  };
}

/* Domain → FormData */
export function mapUncDomainToForm(unc: UncDetailDomain): UncFormData {
  return {
    code: unc.code,
    amount: unc.amount,
    processedDate: unc.processedDate,
  };
}

/* FormData → DTO */
export function mapUncFormToCreateDto(data: UncFormData): UncCreateDto {
  return {
    uncCode: data.code,
    amount: data.amount,
    processedDate: data.processedDate,
  };
}

export function mapUncFormToUpdateDto(data: UncFormData): UncUpdateDto {
  return {
    uncCode: data.code,
    amount: data.amount,
    processedDate: data.processedDate,
  };
}

/* DTO → Domain (Export) */
export function mapUncExportDtoToDomain(dto: UncExportDto): UncExportDomain {
  return {
    id: dto.id,
    code: dto.uncCode,
    createdDate: dto.createdAt,
    amount: dto.amount,
    processedDate: dto.processedDate,
  };
}

export function mapUncRowToBulkCreateDto(unc: UncRow): UncBulkCreateDto {
  return {
    uncCode: unc.code,
    amount: unc.amount,
    processedDate: unc.processedDate,
  };
}

export function mapUncImportFileRowToRow(row: UncImportFileRow): UncRow {
  return {
    ...row,
  };
}

/* FormData <-> SavedData */
export function mapUncFormToSavedData(form: UncFormData): UncFormSavedData {
  return {
    code: form.code,
    amount: form.amount,
    processedDate: form.processedDate,
  };
}

export function mapUncSavedFormToData(saved: UncFormSavedData): UncFormData {
  return { ...saved };
}
