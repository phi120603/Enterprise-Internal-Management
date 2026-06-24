import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { mockUserDetail, type UserDetailResponseDomain } from "@/entities/user";

const MOCK_RESPONSE: UserDetailResponseDomain = {
  user: mockUserDetail,
  perms: { canUpdate: true },
};

type UseUserParams = {
  id: string;
};

export function useUserDetail({ id }: UseUserParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<UserDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.system.userDetail, { id }],

    queryFn: useMock
      ? async () => MOCK_RESPONSE
      : async () => systemService.getUserById(id),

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
