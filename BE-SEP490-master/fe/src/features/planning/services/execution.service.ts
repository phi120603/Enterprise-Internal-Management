import { API_ROUTES } from "@/data/config/routing/api-routes";
import { apiClient } from "@/lib/apiClient";
import {
  type ExecutionFormData,
  mapExecutionFormToCreateDto,
} from "../entities/execution";

export const executionService = {
  async createExecution(data: ExecutionFormData): Promise<{ id: string }> {
    const dto = mapExecutionFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.planning.createExecution,
      dto,
    );

    return { id: res.data.id };
  },
};
