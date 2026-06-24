import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type PermTableResponseDomain } from "@/features/system/entities/perm";

export function usePermList() {
  const result = useQuery<PermTableResponseDomain>({
    queryKey: [...QUERY_KEYS.system.permissions],
    queryFn: async () => systemService.getPermissions(),
  });
  return {
    response: result.data ?? null,
    loading: result.isPending,
    error: result.error,
  };
}
