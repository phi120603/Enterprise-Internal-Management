import { useMemo } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockApplicationResponse,
  mapApplicationDomainToUi,
  type ApplicationResponseDomain,
} from "../../entities/application";
import { applicationService } from "../../services";

export function useLatestPendingApplications() {
  const useMock = APP_CONFIG.features.useMock;

  const queryResult = useQuery<ApplicationResponseDomain>({
    queryKey: [...QUERY_KEYS.application.applications, {}],
    queryFn: useMock
      ? async () => mockApplicationResponse
      : async () => applicationService.getApplications({}),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  const latest = useMemo(() => {
    const list = queryResult.data?.applicationList ?? [];
    return list
      .filter((app) => app.canUserApprove === true)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, APP_CONFIG.home.latestMax)
      .map(mapApplicationDomainToUi);
  }, [queryResult.data]);

  return {
    applications: latest,
    loading: queryResult.isPending,
  };
}
