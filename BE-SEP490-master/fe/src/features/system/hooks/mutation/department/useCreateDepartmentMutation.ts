import { useMutation, useQueryClient } from "@tanstack/react-query";
import { systemService } from "../../../services";
import { type DepartmentFormData } from "@/entities/department";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateDepartmentMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, DepartmentFormData>({
    mutationFn: (data: DepartmentFormData) =>
      systemService.createDepartment(data),
    onSuccess: async () => {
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
      ]);
    },
  });
}
