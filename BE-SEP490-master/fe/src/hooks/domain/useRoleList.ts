import { useQuery } from "@tanstack/react-query";
import { systemService } from "@/features/system/services";
import { mockRoleTable, type RoleDomain } from "@/entities/role";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useRoleList() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<RoleDomain[]>({
    queryKey: [...QUERY_KEYS.system.roles],
    queryFn: useMock
      ? async () => mockRoleTable
      : async () => systemService.getRoles(),
  });

  return {
    roles: result.data ?? [],
    loading: result.isPending,
    error: result.error,
  };
}
