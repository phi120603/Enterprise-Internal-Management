import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type ReplacementOrderCreateContextDtoResponse,
  type ReplacementOrderUpdateContextDtoResponse,
  type ReplacementOrderCreateContextDomain,
  type ReplacementOrderUpdateContextDomain,
  type ReplacementOrderTableDtoResponse,
  type ReplacementOrderDetailDtoResponse,
  type ReplacementOrderTableResponseDomain,
  type ReplacementOrderDetailResponseDomain,
  type ReplacementOrderBaseFilters,
  type ReplacementOrderCreateDto,
  type ReplacementOrderUpdateDto,
  mapReplacementOrderCreateContextDtoToDomain,
  mapReplacementOrderUpdateContextDtoToDomain,
  mapReplacementOrderTableDtoResponseToDomain,
  mapReplacementOrderDetailDtoResponseToDomain,
} from "../entities/replacement-order";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildReplacementOrderQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const replacementOrderService = {
  async getReplacementOrderCreateContext(): Promise<ReplacementOrderCreateContextDomain> {
    const res = await apiClient.get<ReplacementOrderCreateContextDtoResponse>(
      API_ROUTES.application.createReplacementOrder,
    );

    return mapReplacementOrderCreateContextDtoToDomain(res.data);
  },

  async getReplacementOrderUpdateContext(
    id: string,
  ): Promise<ReplacementOrderUpdateContextDomain> {
    const res = await apiClient.get<ReplacementOrderUpdateContextDtoResponse>(
      API_ROUTES.application.updateReplacementOrder(id),
    );

    return mapReplacementOrderUpdateContextDtoToDomain(res.data);
  },

  async getReplacementOrders(
    params?: TableQuery<ReplacementOrderBaseFilters>,
  ): Promise<ReplacementOrderTableResponseDomain> {
    const res = await apiClient.get<ReplacementOrderTableDtoResponse>(
      API_ROUTES.application.replacementOrders,
      withGlobalForbiddenHandling({
        params: buildReplacementOrderQuery(params ?? {}),
      }),
    );
    return mapReplacementOrderTableDtoResponseToDomain(res.data);
  },

  async getReplacementOrderById(
    id: string,
  ): Promise<ReplacementOrderDetailResponseDomain> {
    const res = await apiClient.get<ReplacementOrderDetailDtoResponse>(
      API_ROUTES.application.replacementOrderDetail(id),
    );
    return mapReplacementOrderDetailDtoResponseToDomain(res.data);
  },

  async getReplacementOrderByApplicationId(
    applicationId: string,
  ): Promise<ReplacementOrderDetailResponseDomain> {
    const res = await apiClient.get<ReplacementOrderDetailDtoResponse>(
      API_ROUTES.application.replacementOrderDetailByApplicationId(
        applicationId,
      ),
    );
    return mapReplacementOrderDetailDtoResponseToDomain(res.data);
  },

  async createReplacementOrder(
    data: ReplacementOrderCreateDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createReplacementOrder,
      data,
    );
    return { id: res.data.id };
  },

  async updateReplacementOrder(
    id: string,
    data: ReplacementOrderUpdateDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.updateReplacementOrder(id),
      data,
    );

    return { id: res.data.id };
  },

  async approveReplacementOrder(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveReplacementOrder(id),
      data,
    );

    return res.data.id;
  },

  async rejectReplacementOrder(
    id: string,
    data: RejectApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectReplacementOrder(id),
      data,
    );

    return res.data.id;
  },
};
