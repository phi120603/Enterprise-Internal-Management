import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type PlanCreateContextDomain,
  type PlanCreateContextDtoResponse,
  type PlanDtoType,
  type PlanFilters,
  type PlanFormData,
  mapPlanCreateContextDtoToDomain,
  mapPlanFormToCreateDto,
  mapPlanFormToUpdateDto,
  type PlanExportDomain,
  type PlanExportDto,
  mapPlanExportDtoToDomain,
  type PlanTableDtoResponse,
  type PlanTableResponseDomain,
  mapPlanTableResponseDtoToDomain,
  type PlanDetailDtoResponse,
  type PlanDetailResponseDomain,
  mapPlanDetailResponseDtoToDomain,
} from "../entities/plan";
import { buildPlanQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const planService = {
  async getPlans(
    params?: TableQuery<PlanFilters>,
  ): Promise<PlanTableResponseDomain> {
    const res = await apiClient.get<PlanTableDtoResponse>(
      API_ROUTES.planning.plans,
      {
        params: buildPlanQuery(params ?? {}),
      },
    );

    return mapPlanTableResponseDtoToDomain(res.data);
  },

  async getPlansExport(
    params?: TableQuery<PlanFilters>,
  ): Promise<PlanExportDomain[]> {
    const res = await apiClient.get<PlanExportDto[]>(
      API_ROUTES.planning.plans,
      {
        params: buildPlanQuery(params ?? {}),
      },
    );

    if (!Array.isArray(res.data)) return [];
    return res.data.map(mapPlanExportDtoToDomain);
  },

  async getPlanById(id: string): Promise<PlanDetailResponseDomain> {
    const res = await apiClient.get<PlanDetailDtoResponse>(
      API_ROUTES.planning.planDetail(id),
    );
    return mapPlanDetailResponseDtoToDomain(res.data);
  },

  async getPlanCreateContext(
    projectId: string,
    planType: PlanDtoType,
  ): Promise<PlanCreateContextDomain> {
    const res = await apiClient.get<PlanCreateContextDtoResponse>(
      API_ROUTES.planning.createPlan,
      {
        params: {
          projectId,
          planType,
        },
      },
    );

    return mapPlanCreateContextDtoToDomain(res.data);
  },

  async createPlan(data: PlanFormData): Promise<{ id: string }> {
    const dto = mapPlanFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.planning.createPlan,
      dto,
    );

    return { id: res.data.id };
  },

  async updatePlan(id: string, data: PlanFormData): Promise<void> {
    const dto = mapPlanFormToUpdateDto(data);

    await apiClient.put(API_ROUTES.planning.updatePlan(id), dto);
  },
};
