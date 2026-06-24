import { assertMapped, formatDateTimeISOToVN } from "@/utils";
import { mapTaskDomainToUi, mapTaskDtoToDomain } from "../task";
import { decimalToPercentage, formatDateISOToVN, roundTo } from "@/utils";
import {
  type PhaseCreateDto,
  type PhaseDetailDto,
  type PhaseDetailDtoResponse,
  type PhaseExportDto,
  type PhaseTableDto,
  type PhaseTableDtoResponse,
  type PhaseUpdateDto,
} from "./phase.dto";
import { type PhaseExportDomain } from "./phase.export";
import { type PhaseFormData } from "./phase.form";
import {
  type PhaseTableDomain,
  type PhaseDetailDomain,
  type PhaseDetailResponseDomain,
  type PhaseTableResponseDomain,
} from "./phase.model";
import {
  PHASE_STATUS_DOMAIN_TO_UI,
  PHASE_STATUS_DTO_TO_DOMAIN,
} from "./phase.status.map";
import {
  type PhaseDetailResponseUi,
  type PhaseDetailUi,
  type PhaseTableResponseUi,
  type PhaseTableUi,
} from "./phase.ui";

/** DTO -> Domain */
export function mapPhaseTableDtoToDomain(dto: PhaseTableDto): PhaseTableDomain {
  return {
    id: dto.id,
    name: dto.phaseName,
    createdTime: dto.createdTime,
    status: assertMapped(
      PHASE_STATUS_DTO_TO_DOMAIN[dto.phaseStatus],
      `Unknown phase status from DTO: ${dto.phaseStatus}`,
    ),
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    progress: dto.progress,
    taskCount: dto.taskCount,
  };
}

export function mapPhaseDetailDtoToDomain(
  dto: PhaseDetailDto,
): PhaseDetailDomain {
  return {
    id: dto.id,
    name: dto.phaseName,
    createdTime: dto.createdTime,
    status: assertMapped(
      PHASE_STATUS_DTO_TO_DOMAIN[dto.phaseStatus],
      `Unknown phase status from DTO: ${dto.phaseStatus}`,
    ),
    progress: dto.progress,
    startDate: dto.startDate,
    dueDate: dto.dueDate,
    tasks: dto.tasks.map(mapTaskDtoToDomain),
  };
}

export function mapPhaseTableResponseDtoToDomain(
  dto: PhaseTableDtoResponse,
): PhaseTableResponseDomain {
  return {
    phaseList: dto.phaseList.map(mapPhaseTableDtoToDomain),
  };
}

export function mapPhaseDetailResponseDtoToDomain(
  dto: PhaseDetailDtoResponse,
): PhaseDetailResponseDomain {
  return {
    phase: mapPhaseDetailDtoToDomain(dto.phase),
  };
}

/* Domain -> UI */
export function mapPhaseTableDomainToUi(phase: PhaseTableDomain): PhaseTableUi {
  return {
    id: phase.id,
    name: phase.name,
    createdTime: formatDateTimeISOToVN(phase.createdTime),
    status: assertMapped(
      PHASE_STATUS_DOMAIN_TO_UI[phase.status],
      `Unknown phase status for UI: ${phase.status}`,
    ),
    taskCount: String(phase.taskCount),
    startDate: formatDateISOToVN(phase.startDate),
    dueDate: formatDateISOToVN(phase.dueDate),
    progress: `${roundTo(decimalToPercentage(phase.progress), 2)}%`,
  };
}

export function mapPhaseDetailDomainToUi(
  phase: PhaseDetailDomain,
): PhaseDetailUi {
  return {
    id: phase.id,
    name: phase.name,
    createdTime: formatDateTimeISOToVN(phase.createdTime),
    status: assertMapped(
      PHASE_STATUS_DOMAIN_TO_UI[phase.status],
      `Unknown phase status for UI: ${phase.status}`,
    ),
    progress: `${roundTo(decimalToPercentage(phase.progress), 2)}%`,
    startDate: formatDateISOToVN(phase.startDate),
    dueDate: formatDateISOToVN(phase.dueDate),
    tasks: phase.tasks.map(mapTaskDomainToUi),
  };
}

export function mapPhaseTableResponseDomainToUi(
  response: PhaseTableResponseDomain,
): PhaseTableResponseUi {
  return {
    phaseList: response.phaseList.map(mapPhaseTableDomainToUi),
  };
}

export function mapPhaseDetailResponseDomainToUi(
  response: PhaseDetailResponseDomain,
): PhaseDetailResponseUi {
  return {
    phase: mapPhaseDetailDomainToUi(response.phase),
  };
}

/* Domain -> FormData */
export function mapPhaseDomainToForm(phase: PhaseDetailDomain): PhaseFormData {
  return {
    planId: "",
    planName: "",
    planStartDate: "",
    planDueDate: "",
    name: phase.name,
    startDate: phase.startDate,
    dueDate: phase.dueDate,
  };
}

/* FormData -> DTO */
export function mapPhaseFormToCreateDto(data: PhaseFormData): PhaseCreateDto {
  return {
    planId: data.planId,
    phaseName: data.name,
    startDate: data.startDate,
    dueDate: data.dueDate,
  };
}

export function mapPhaseFormToUpdateDto(data: PhaseFormData): PhaseUpdateDto {
  return {
    phaseName: data.name,
    startDate: data.startDate,
    dueDate: data.dueDate,
  };
}

/* DTO -> Domain (Export) */
export function mapPhaseExportDtoToDomain(
  dto: PhaseExportDto,
): PhaseExportDomain {
  return {
    id: dto.id,
    name: dto.phaseName,
    status: assertMapped(
      PHASE_STATUS_DTO_TO_DOMAIN[dto.phaseStatus],
      `Unknown phase status from DTO: ${dto.phaseStatus}`,
    ),
    description: dto.phaseDescription,
  };
}
