import { useMutation, useQueryClient } from "@tanstack/react-query";
import { systemService } from "../../../services";
import { type UserFormData } from "@/entities/user";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type CreateUserPayload = {
  data: UserFormData;
  password: string;
  createScopeOwnDepartmentOnly: boolean;
  file?: Blob | null;
};

export function useCreateUserMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CreateUserPayload>({
    mutationFn: ({ data, password, createScopeOwnDepartmentOnly, file }) =>
      systemService.createUser(
        data,
        password,
        createScopeOwnDepartmentOnly,
        file,
      ),
    onSuccess: async () => {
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
          queryKey: QUERY_KEYS.system.departmentDetail,
        }),
      ]);
    },
  });
}
