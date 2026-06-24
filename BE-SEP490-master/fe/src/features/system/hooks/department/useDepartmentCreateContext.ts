import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type DepartmentCreateContextDomain } from "@/entities/department";
import { systemService } from "../../services";

export function useDepartmentCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DepartmentCreateContextDomain>({
    queryKey: QUERY_KEYS.system.departmentCreateContext,

    queryFn: useMock
      ? async () => ({})
      : async () => systemService.getDepartmentCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
