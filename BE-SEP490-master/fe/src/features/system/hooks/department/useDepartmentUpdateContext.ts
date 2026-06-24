import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockDepartmentDetail,
  type DepartmentUpdateContextDomain,
} from "@/entities/department";
import { systemService } from "../../services";

type UseDepartmentUpdateContextParams = {
  id: string;
};

const MOCK: DepartmentUpdateContextDomain = {
  ...mockDepartmentDetail,
  canUpdateStatus: true,
  isPermittedToUpdateStatus: true,
  isDepartmentNotEmpty: false,
};

export function useDepartmentUpdateContext({
  id,
}: UseDepartmentUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DepartmentUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.system.departmentUpdateContext, { id }],

    queryFn: useMock
      ? async () => MOCK
      : async () => systemService.getDepartmentUpdateContext(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
