import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockDepartmentDetail,
  type DepartmentDetailResponseDomain,
} from "@/entities/department";

const MOCK_RESPONSE: DepartmentDetailResponseDomain = {
  department: mockDepartmentDetail,
  perms: { canUpdate: true },
};

type UseDepartmentParams = {
  id: string;
};

export function useDepartmentDetail({ id }: UseDepartmentParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<DepartmentDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.system.departmentDetail, { id }],

    queryFn: useMock
      ? async () => MOCK_RESPONSE
      : async () => systemService.getDepartmentById(id),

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
