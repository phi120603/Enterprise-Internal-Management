import { formatDateTimeISOToVN } from "@/utils";
import { mapPlanTableDomainToUi, mapPlanTableDtoToDomain } from "../plan";
import {
  type ProjectCreateContextDtoResponse,
  type ProjectCreateDto,
  type ProjectDetailDto,
  type ProjectDetailDtoResponse,
  type ProjectExportDto,
  type ProjectTableDto,
  type ProjectTableDtoResponse,
  type ProjectUpdateContextDtoResponse,
  type ProjectUpdateDto,
} from "./project.dto";
import { type ProjectExportDomain } from "./project.export";
import {
  type ProjectFormData,
  type ProjectFormSavedData,
} from "./project.form";
import {
  type ProjectCreateContextDomain,
  type ProjectDetailDomain,
  type ProjectDetailResponseDomain,
  type ProjectTableDomain,
  type ProjectTableResponseDomain,
  type ProjectUpdateContextDomain,
} from "./project.model";
import {
  type ProjectDetailResponseUi,
  type ProjectDetailUi,
  type ProjectTableResponseUi,
  type ProjectTableUi,
} from "./project.ui";

/** DTO → Domain */
export function mapProjectTableDtoToDomain(
  dto: ProjectTableDto,
): ProjectTableDomain {
  return {
    id: dto.id,
    name: dto.projectName,
    createdTime: dto.createdTime,
    description: dto.description,
    planCount: dto.planCount,
  };
}

export function mapProjectDetailDtoToDomain(
  dto: ProjectDetailDto,
): ProjectDetailDomain {
  return {
    id: dto.id,
    name: dto.projectName,
    createdTime: dto.createdTime,
    description: dto.description,
    plans: dto.plans.map(mapPlanTableDtoToDomain),
  };
}

export function mapProjectTableResponseDtoToDomain(
  dto: ProjectTableDtoResponse,
): ProjectTableResponseDomain {
  return {
    projectList: dto.projectList.map(mapProjectTableDtoToDomain),
    perms: dto.perms,
  };
}

export function mapProjectDetailResponseDtoToDomain(
  dto: ProjectDetailDtoResponse,
): ProjectDetailResponseDomain {
  return {
    project: mapProjectDetailDtoToDomain(dto.project),
    perms: dto.perms,
  };
}

export function mapProjectCreateContextDtoToDomain(
  _dto: ProjectCreateContextDtoResponse,
): ProjectCreateContextDomain {
  return {};
}

export function mapProjectUpdateContextDtoToDomain(
  _dto: ProjectUpdateContextDtoResponse,
): ProjectUpdateContextDomain {
  return {};
}

/** Domain → UI */
export function mapProjectTableDomainToUi(
  project: ProjectTableDomain,
): ProjectTableUi {
  return {
    id: project.id,
    name: project.name,
    createdTime: formatDateTimeISOToVN(project.createdTime),
    description: project.description,
    planCount: String(project.planCount),
  };
}

export function mapProjectDetailDomainToUi(
  project: ProjectDetailDomain,
): ProjectDetailUi {
  return {
    id: project.id,
    name: project.name,
    createdTime: formatDateTimeISOToVN(project.createdTime),
    description: project.description,
    plans: project.plans.map(mapPlanTableDomainToUi),
  };
}

export function mapProjectTableResponseDomainToUi(
  response: ProjectTableResponseDomain,
): ProjectTableResponseUi {
  return {
    projectList: response.projectList.map(mapProjectTableDomainToUi),
    perms: response.perms,
  };
}

export function mapProjectDetailResponseDomainToUi(
  response: ProjectDetailResponseDomain,
): ProjectDetailResponseUi {
  return {
    project: mapProjectDetailDomainToUi(response.project),
    perms: response.perms,
  };
}

/** Domain → FormData */
export function mapProjectDomainToForm(
  project: ProjectDetailDomain,
): ProjectFormData {
  return {
    name: project.name,
    description: project.description,
  };
}

/** FormData → DTO */
export function mapProjectFormToCreateDto(
  data: ProjectFormData,
): ProjectCreateDto {
  return {
    projectName: data.name,
    projectDescription: data.description,
  };
}

export function mapProjectFormToUpdateDto(
  data: ProjectFormData,
): ProjectUpdateDto {
  return {
    projectName: data.name,
    projectDescription: data.description,
  };
}

/** DTO → Domain (Export) */
export function mapProjectExportDtoToDomain(
  dto: ProjectExportDto,
): ProjectExportDomain {
  return {
    id: dto.id,
    name: dto.projectName,
    createdTime: dto.createdTime,
    description: dto.projectDescription,
  };
}

export function mapProjectFormToSavedData(
  form: ProjectFormData,
): ProjectFormSavedData {
  return { name: form.name, description: form.description };
}

export function mapProjectSavedFormToData(
  saved: ProjectFormSavedData,
): ProjectFormData {
  return { name: saved.name, description: saved.description };
}
