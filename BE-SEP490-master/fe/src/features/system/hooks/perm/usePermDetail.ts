import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type PermDetailResponseDomain } from "@/features/system/entities/perm";

export function usePermDetail({ id }: { id: string }) {
  const result = useQuery<PermDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.system.permissionDetail, { id }],
    queryFn: async () => systemService.getPermissionById(id),
    enabled: !!id,
  });
  return {
    detail: result.data ?? null,
    loading: result.isPending,
    error: result.error,
  };
}
