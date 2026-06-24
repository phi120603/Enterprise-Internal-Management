import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type PhaseFormData,
  mapPhaseFormToCreateDto,
  mapPhaseFormToUpdateDto,
  type PhaseDetailDtoResponse,
  type PhaseDetailResponseDomain,
  mapPhaseDetailResponseDtoToDomain,
} from "../entities/phase";

export const phaseService = {
  async getPhaseById(id: string): Promise<PhaseDetailResponseDomain> {
    const res = await apiClient.get<PhaseDetailDtoResponse>(
      API_ROUTES.planning.phaseDetail(id),
    );
    return mapPhaseDetailResponseDtoToDomain(res.data);
  },

  async createPhase(data: PhaseFormData): Promise<{ id: string }> {
    const dto = mapPhaseFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.planning.createPhase,
      dto,
    );

    return { id: res.data.id };
  },

  async updatePhase(id: string, data: PhaseFormData): Promise<void> {
    const dto = mapPhaseFormToUpdateDto(data);

    await apiClient.put(API_ROUTES.planning.updatePhase(id), dto);
  },
};
