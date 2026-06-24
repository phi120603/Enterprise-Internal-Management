import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { mockUserTable } from "@/entities/user";
import { taskService } from "@/features/planning/services";

export function usePlanningAssignees() {
  const { data = [] } = useQuery({
    queryKey: ["taskAssignableEmployees"],
    queryFn: APP_CONFIG.features.useMock
      ? async () =>
          mockUserTable.map((user) => {
            const primaryRole = user.departmentRoles[0];

            return {
              id: user.id,
              name: user.name,
              departmentName: primaryRole?.departmentName ?? "",
              roleName: primaryRole?.roleName ?? "",
            };
          })
      : async () => taskService.getTaskAssignableEmployees(),
    staleTime: 0,
  });

  return data.map((user) => ({
    label: `${user.name} - ${user.departmentName} - ${user.roleName}`,
    value: user.id,
  }));
}
