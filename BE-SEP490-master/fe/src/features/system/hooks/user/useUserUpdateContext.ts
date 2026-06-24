import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { mockUserDetail, type UserUpdateContextDomain } from "@/entities/user";
import { systemService } from "../../services";

type UseUserUpdateContextParams = {
  id: string;
};

const MOCK: UserUpdateContextDomain = {
  ...mockUserDetail,
  departments: [{ id: "dept-1", name: "Phòng kỹ thuật", code: "KT" }],
  roles: [{ id: "role-1", name: "Nhân viên", code: "ROLE_STAFF" }],
  createScopeOwnDepartmentOnly: false,
  canUpdateStatus: true,
  isOwnAccount: false,
  isPermittedToUpdateStatus: true,
};

export function useUserUpdateContext({ id }: UseUserUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<UserUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.system.userUpdateContext, { id }],

    queryFn: useMock
      ? async () => MOCK
      : async () => systemService.getUserUpdateContext(id),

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
