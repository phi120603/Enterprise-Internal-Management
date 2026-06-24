import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type ApplicationDtoResponse,
  type ApplicationResponseDomain,
  type ApplicationExportDomain,
  type ApplicationFilters,
  mapApplicationResponseDtoToDomain,
  mapApplicationExportDtoToDomain,
} from "../entities/application";
import { buildApplicationQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const applicationService = {
  async getApplications(
    params?: TableQuery<ApplicationFilters>,
  ): Promise<ApplicationResponseDomain> {
    const res = await apiClient.get<ApplicationDtoResponse>(
      API_ROUTES.application.applications,
      withGlobalForbiddenHandling({
        params: buildApplicationQuery(params ?? {}),
      }),
    );

    return mapApplicationResponseDtoToDomain(res.data);
  },

  async getApplicationsExport(
    params?: TableQuery<ApplicationFilters>,
  ): Promise<ApplicationExportDomain[]> {
    const res = await apiClient.get<ApplicationDtoResponse>(
      API_ROUTES.application.applications,
      {
        params: buildApplicationQuery(params ?? {}),
      },
    );

    return res.data.applicationList.map(mapApplicationExportDtoToDomain);
  },
};
