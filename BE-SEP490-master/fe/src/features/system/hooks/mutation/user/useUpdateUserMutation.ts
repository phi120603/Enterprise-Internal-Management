import { useMutation, useQueryClient } from "@tanstack/react-query";
import { systemService } from "../../../services";
import { type UpdateUserResponse, type UserFormData } from "@/entities/user";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateUserVariables = {
  id: string;
  data: UserFormData;
  originalStatus: UserFormData["userStatus"];
  file?: Blob | null;
};

export function useUpdateUserMutation() {
  const queryClient = useQueryClient();

  return useMutation<UpdateUserResponse, ApiError, UpdateUserVariables>({
    mutationFn: ({ id, data, originalStatus, file }: UpdateUserVariables) =>
      systemService.updateUser(id, data, originalStatus, file),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.system.users }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.userExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.userCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.userUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.system.userDetail, { id: variables.id }],
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.account.myProfile,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.departmentDetail,
        }),
      ]);
    },
  });
}
