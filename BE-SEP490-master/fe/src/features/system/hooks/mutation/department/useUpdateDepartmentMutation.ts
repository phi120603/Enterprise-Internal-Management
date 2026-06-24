import { useMutation, useQueryClient } from "@tanstack/react-query";
import { systemService } from "../../../services";
import {
  type DepartmentFormData,
  type UpdateDepartmentResponse,
} from "@/entities/department";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateDepartmentVariables = {
  id: string;
  data: DepartmentFormData;
  originalStatus: DepartmentFormData["status"];
};

export function useUpdateDepartmentMutation() {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateDepartmentResponse,
    ApiError,
    UpdateDepartmentVariables
  >({
    mutationFn: ({ id, data, originalStatus }: UpdateDepartmentVariables) =>
      systemService.updateDepartment(id, data, originalStatus),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.departments,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.departmentExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.departmentCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.system.departmentUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.system.departmentDetail,
            { id: variables.id },
          ],
        }),
      ]);
    },
  });
}
