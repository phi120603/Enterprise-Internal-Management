import {
  assertMapped,
  byDateTime,
  decimalToPercentage,
  formatDateISOToVN,
  formatDateTimeISOToVN,
  roundTo,
} from "@/utils";
import { mapPhaseTableDomainToUi, mapPhaseTableDtoToDomain } from "../phase";
import {
  type PlanCreateDto,
  type PlanCreateContextDtoResponse,
  type PlanDetailDto,
  type PlanDetailDtoResponse,
  type PlanExportDto,
  type PlanTableDto,
  type PlanTableDtoResponse,
  type PlanUpdateDto,
} from "./plan.dto";
import { type PlanExportDomain } from "./plan.export";
import { type PlanFormData, type PlanFormSavedData } from "./plan.form";
import {
  type PlanCreateContextDomain,
  type PlanCollectionDomain,
  type PlanDetailDomain,
  type PlanDetailResponseDomain,
  type PlanTableDomain,
  type PlanTableResponseDomain,
} from "./plan.model";
import {
  PLAN_STATUS_DOMAIN_TO_UI,
  PLAN_STATUS_DTO_TO_DOMAIN,
} from "./plan.status.map";
import {
  PLAN_TYPE_DOMAIN_TO_UI,
  PLAN_TYPE_DTO_TO_DOMAIN,
  PLAN_TYPE_DOMAIN_TO_DTO,
} from "./plan.type.map";
import {
  type PlanCollectionUi,
  type PlanDetailResponseUi,
  type PlanDetailUi,
  type PlanTableResponseUi,
  type PlanTableUi,
} from "./plan.ui";
import { APP_CONFIG } from "@/data/config/app.config";
import { roundToDecimalPlaces } from "@/utils/number.util";

function mapPlanCollectionDtoToDomain(
  dto: PlanDetailDto["drawings"][number],
): PlanCollectionDomain {
  return {
    id: dto.id,
    name: dto.drawingName,
    code: dto.drawingCode,
    updateAt: dto.updateAt,
    createBy: dto.createBy.fullName,
  };
}

function mapPlanCollectionDomainToUi(
  collection: PlanCollectionDomain,
): PlanCollectionUi {
  return {
    id: collection.id,
    name: collection.name,
    code: collection.code,
    updateAt: formatDateISOToVN(collection.updateAt),
    createBy: collection.createBy,
  };
}

/** DTO → Domain */
export function mapPlanTableDtoToDomain(dto: PlanTableDto): PlanTableDomain {
  return {
    id: dto.id,
    name: dto.planName,
    status: assertMapped(
      PLAN_STATUS_DTO_TO_DOMAIN[dto.planStatus],
      `Unknown plan status from DTO: ${dto.planStatus}`,
    ),
    type: assertMapped(
      PLAN_TYPE_DTO_TO_DOMAIN[dto.planType],
      `Unknown plan type from DTO: ${dto.planType}`,
    ),
    designPlanId: dto.designPlanId,
    description: dto.planDescription,
    progress: dto.progress,
    spi: dto.spi,
    ev: dto.ev,
    pv: dto.pv,
    pvAtDate: dto.pvAtDate,
    createdTime: dto.createdTime,
    updatedTime: dto.updatedTime,
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    target: dto.budget,
    fullName: dto.creator.fullName,
    project: {
      id: dto.project.projectId,
      name: dto.project.projectName,
    },
  };
}

export function mapPlanDetailDtoToDomain(dto: PlanDetailDto): PlanDetailDomain {
  return {
    id: dto.id,
    name: dto.planName,
    status: assertMapped(
      PLAN_STATUS_DTO_TO_DOMAIN[dto.planStatus],
      `Unknown plan status from DTO: ${dto.planStatus}`,
    ),
    type: assertMapped(
      PLAN_TYPE_DTO_TO_DOMAIN[dto.planType],
      `Unknown plan type from DTO: ${dto.planType}`,
    ),
    designPlanId: dto.designPlanId,
    description: dto.planDescription,
    spi: dto.spi,
    ev: dto.ev,
    pv: dto.pv,
    pvAtDate: dto.pvAtDate,
    createdTime: dto.createdTime,
    updatedTime: dto.updatedTime,
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    target: dto.budget,
    fullName: dto.creator.fullName,
    project: {
      id: dto.project.projectId,
      name: dto.project.projectName,
    },
    progress: dto.progress,
    phases: dto.phases.map(mapPhaseTableDtoToDomain),
    collections: dto.drawings.map(mapPlanCollectionDtoToDomain),
  };
}

export function mapPlanTableResponseDtoToDomain(
  dto: PlanTableDtoResponse,
): PlanTableResponseDomain {
  return {
    planList: dto.planList.map(mapPlanTableDtoToDomain),
  };
}

export function mapPlanDetailResponseDtoToDomain(
  dto: PlanDetailDtoResponse,
): PlanDetailResponseDomain {
  return {
    plan: mapPlanDetailDtoToDomain(dto.plan),
    perms: dto.perms,
  };
}

export function mapPlanCreateContextDtoToDomain(
  dto: PlanCreateContextDtoResponse,
): PlanCreateContextDomain {
  return {
    designPlan: dto.designPlan
      ? mapPlanDetailDtoToDomain(dto.designPlan)
      : null,
  };
}

/* Domain → UI */
export function mapPlanTableDomainToUi(plan: PlanTableDomain): PlanTableUi {
  return {
    id: plan.id,
    name: plan.name,
    status: assertMapped(
      PLAN_STATUS_DOMAIN_TO_UI[plan.status],
      `Unknown plan status for UI: ${plan.status}`,
    ),
    type: assertMapped(
      PLAN_TYPE_DOMAIN_TO_UI[plan.type],
      `Unknown plan type for UI: ${plan.type}`,
    ),
    description: plan.description,
    createdTime: formatDateTimeISOToVN(plan.createdTime),
    startDate: formatDateISOToVN(plan.startDate),
    dueDate: formatDateISOToVN(plan.dueDate),
    target: String(plan.target),
    fullName: plan.fullName,
    project: {
      id: plan.project.id,
      name: plan.project.name,
    },
    progress: `${roundTo(decimalToPercentage(plan.progress), 2)}%`,
  };
}

export function mapPlanDetailDomainToUi(plan: PlanDetailDomain): PlanDetailUi {
  return {
    id: plan.id,
    name: plan.name,
    status: assertMapped(
      PLAN_STATUS_DOMAIN_TO_UI[plan.status],
      `Unknown plan status for UI: ${plan.status}`,
    ),
    type: assertMapped(
      PLAN_TYPE_DOMAIN_TO_UI[plan.type],
      `Unknown plan type for UI: ${plan.type}`,
    ),
    description: plan.description,
    createdTime: formatDateTimeISOToVN(plan.createdTime),
    startDate: formatDateISOToVN(plan.startDate),
    dueDate: formatDateISOToVN(plan.dueDate),
    target: String(plan.target),
    fullName: plan.fullName,
    project: {
      id: plan.project.id,
      name: plan.project.name,
    },
    progress: `${roundTo(decimalToPercentage(plan.progress), 2)}%`,
    updatedTime: formatDateTimeISOToVN(plan.updatedTime),
    spi: String(roundTo(plan.spi, 2)),
    ev: String(plan.ev),
    pv: String(plan.pv),
    pvAtDate: String(
      roundToDecimalPlaces(
        plan.pvAtDate,
        APP_CONFIG.ui.number.roundToDecimalPlaces,
      ),
    ),
    designPlanId: plan.designPlanId ?? undefined,
    phases: [...plan.phases]
      .sort(byDateTime((p) => p.createdTime))
      .map(mapPhaseTableDomainToUi),
    collections: [...plan.collections]
      .sort(byDateTime((collection) => collection.updateAt, "desc"))
      .map(mapPlanCollectionDomainToUi),
  };
}

export function mapPlanTableResponseDomainToUi(
  response: PlanTableResponseDomain,
): PlanTableResponseUi {
  return {
    planList: response.planList.map(mapPlanTableDomainToUi),
  };
}

export function mapPlanDetailResponseDomainToUi(
  response: PlanDetailResponseDomain,
): PlanDetailResponseUi {
  return {
    plan: mapPlanDetailDomainToUi(response.plan),
    perms: response.perms,
  };
}

/* Domain → FormData */
export function mapPlanDomainToForm(plan: PlanDetailDomain): PlanFormData {
  return {
    name: plan.name,
    description: plan.description,
    startDate: plan.startDate,
    dueDate: plan.dueDate,
    target: String(plan.target),
    planType: plan.type,
    designPlanId: plan.designPlanId ?? "",
    designPlanStartDate: "",
    designPlanDueDate: "",
    projectId: plan.project.id,
    projectName: plan.project.name,
  };
}

/* FormData → DTO */
export function mapPlanFormToCreateDto(data: PlanFormData): PlanCreateDto {
  return {
    planName: data.name,
    planDescription: data.description,
    startDate: data.startDate,
    dueDate: data.dueDate,
    budget: Number(data.target),
    planType: PLAN_TYPE_DOMAIN_TO_DTO[data.planType],
    projectId: data.projectId,
    designPlanId: data.designPlanId || undefined,
  };
}

export function mapPlanFormToUpdateDto(data: PlanFormData): PlanUpdateDto {
  return {
    planName: data.name,
    planDescription: data.description,
    startDate: data.startDate,
    dueDate: data.dueDate,
    budget: Number(data.target),
  };
}

/* FormData <-> SavedData */
export function mapPlanFormToSavedData(form: PlanFormData): PlanFormSavedData {
  return {
    name: form.name,
    description: form.description,
    startDate: form.startDate,
    dueDate: form.dueDate,
    target: form.target,
    planType: form.planType,
    designPlanId: form.designPlanId,
    designPlanStartDate: form.designPlanStartDate,
    designPlanDueDate: form.designPlanDueDate,
    projectId: form.projectId,
    projectName: form.projectName,
  };
}

export function mapPlanSavedFormToData(saved: PlanFormSavedData): PlanFormData {
  return {
    name: saved.name,
    description: saved.description,
    startDate: saved.startDate,
    dueDate: saved.dueDate,
    target: saved.target,
    planType: saved.planType,
    designPlanId: saved.designPlanId,
    designPlanStartDate: saved.designPlanStartDate,
    designPlanDueDate: saved.designPlanDueDate,
    projectId: saved.projectId,
    projectName: saved.projectName,
  };
}

/* DTO → Domain (Export) */
export function mapPlanExportDtoToDomain(dto: PlanExportDto): PlanExportDomain {
  return {
    id: dto.id,
    name: dto.planName,
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    target: dto.budget,
    fullName: dto.creator.fullName,
    description: dto.planDescription,
  };
}
