import { useMutation, useQueryClient } from "@tanstack/react-query";
import { systemService } from "@/features/system/services";
import { type PermUpdateDto } from "@/features/system/entities/perm";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdatePermissionVariables = {
  id: string;
  data: PermUpdateDto;
};

export function useUpdatePermissionMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, UpdatePermissionVariables>({
    mutationFn: ({ id, data }: UpdatePermissionVariables) =>
      systemService.updatePermission(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.permissions,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.system.permissionDetail,
            { id: variables.id },
          ],
        }),
      ]);
    },
  });
}
