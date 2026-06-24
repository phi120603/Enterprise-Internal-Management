import { API_ROUTES } from "@/data/config/routing/api-routes";
import { apiClient } from "@/lib/apiClient";
import {
  type ProductivityFormData,
  mapProductivityFormToUpdateDto,
} from "../entities/productivity";

export const productivityService = {
  async updateProductivity(
    id: string | number,
    data: ProductivityFormData,
  ): Promise<void> {
    const dto = mapProductivityFormToUpdateDto(data);
    await apiClient.put(API_ROUTES.planning.updateProductivity(id), dto);
  },
};
