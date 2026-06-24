import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type UserCreateContextDomain } from "@/entities/user";
import { systemService } from "../../services";

const MOCK: UserCreateContextDomain = {
  departments: [{ id: "dept-1", name: "Phòng kỹ thuật", code: "KT" }],
  roles: [{ id: "role-1", name: "Nhân viên", code: "ROLE_STAFF" }],
  createScopeOwnDepartmentOnly: false,
};

export function useUserCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<UserCreateContextDomain>({
    queryKey: QUERY_KEYS.system.userCreateContext,

    queryFn: useMock
      ? async () => MOCK
      : async () => systemService.getUserCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
