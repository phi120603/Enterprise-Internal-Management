import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import { type UserTableDto, mapUserTableDtoToDomain } from "@/entities/user";
import {
  type TaskFormData,
  mapTaskFormToCreateDto,
  mapTaskFormToUpdateDto,
} from "../entities/task";

export const taskService = {
  async getTaskAssignableEmployees(): Promise<
    Array<{
      id: string;
      name: string;
      departmentName: string;
      roleName: string;
    }>
  > {
    const res = await apiClient.get<UserTableDto[]>(
      API_ROUTES.planning.taskAssignableEmployees,
    );

    return res.data.map((user) => {
      const domain = mapUserTableDtoToDomain(user);
      const primaryRole = domain.departmentRoles[0];

      return {
        id: domain.id,
        name: domain.name,
        departmentName: primaryRole?.departmentName ?? "",
        roleName: primaryRole?.roleName ?? "",
      };
    });
  },

  async createTask(data: TaskFormData): Promise<{ id: string }> {
    const dto = mapTaskFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.planning.createTask,
      dto,
    );

    return { id: res.data.id };
  },

  async updateTask(id: string, data: TaskFormData): Promise<void> {
    const dto = mapTaskFormToUpdateDto(data);

    await apiClient.put(API_ROUTES.planning.updateTask(id), dto);
  },
};
