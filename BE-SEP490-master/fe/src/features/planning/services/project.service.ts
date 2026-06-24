import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type ProjectCreateContextDomain,
  type ProjectCreateContextDtoResponse,
  type ProjectFilters,
  type ProjectFormData,
  type ProjectUpdateContextDomain,
  type ProjectUpdateContextDtoResponse,
  mapProjectCreateContextDtoToDomain,
  mapProjectUpdateContextDtoToDomain,
  mapProjectFormToCreateDto,
  mapProjectFormToUpdateDto,
  type ProjectExportDomain,
  type ProjectExportDto,
  mapProjectExportDtoToDomain,
  type ProjectTableDtoResponse,
  type ProjectTableResponseDomain,
  mapProjectTableResponseDtoToDomain,
  type ProjectDetailDtoResponse,
  type ProjectDetailResponseDomain,
  mapProjectDetailResponseDtoToDomain,
} from "../entities/project";
import { buildProjectQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const projectService = {
  async getProjects(
    params?: TableQuery<ProjectFilters>,
  ): Promise<ProjectTableResponseDomain> {
    const res = await apiClient.get<ProjectTableDtoResponse>(
      API_ROUTES.planning.projects,
      {
        params: buildProjectQuery(params ?? {}),
      },
    );

    return mapProjectTableResponseDtoToDomain(res.data);
  },

  async getProjectsExport(
    params?: TableQuery<ProjectFilters>,
  ): Promise<ProjectExportDomain[]> {
    const res = await apiClient.get<ProjectExportDto[]>(
      API_ROUTES.planning.projects,
      {
        params: buildProjectQuery(params ?? {}),
      },
    );

    if (!Array.isArray(res.data)) return [];
    return res.data.map(mapProjectExportDtoToDomain);
  },

  async getProjectById(id: string): Promise<ProjectDetailResponseDomain> {
    const res = await apiClient.get<ProjectDetailDtoResponse>(
      API_ROUTES.planning.projectDetail(id),
    );
    return mapProjectDetailResponseDtoToDomain(res.data);
  },

  async getProjectCreateContext(): Promise<ProjectCreateContextDomain> {
    const res = await apiClient.get<ProjectCreateContextDtoResponse>(
      API_ROUTES.planning.createProject,
    );

    return mapProjectCreateContextDtoToDomain(res.data);
  },

  async getProjectUpdateContext(
    id: string,
  ): Promise<ProjectUpdateContextDomain> {
    const res = await apiClient.get<ProjectUpdateContextDtoResponse>(
      API_ROUTES.planning.updateProject(id),
    );

    return mapProjectUpdateContextDtoToDomain(res.data);
  },

  async createProject(data: ProjectFormData): Promise<{ id: string }> {
    const dto = mapProjectFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.planning.createProject,
      dto,
    );

    return { id: res.data.id };
  },

  async updateProject(
    id: string,
    data: ProjectFormData,
  ): Promise<{ id: string }> {
    const dto = mapProjectFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.planning.updateProject(id),
      dto,
    );

    return { id: res.data.id };
  },
};
