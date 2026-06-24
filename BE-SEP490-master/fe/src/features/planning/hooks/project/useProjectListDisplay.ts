import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromVnString,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type ProjectFilters,
  type ProjectTableDomain,
  type ProjectTableUi,
  mapProjectTableDomainToUi,
} from "@/features/planning/entities/project";

export function useProjectListDisplay(
  data: ProjectTableDomain[] | undefined,
  tableQuery: {
    filters: ProjectFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<ProjectTableUi> {
  const projectsUi = useMemo(
    () => (data ?? []).map(mapProjectTableDomainToUi),
    [data],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (project: ProjectTableUi) => project.name,
      tableQuery.filters.name,
    );
    const createdTimeFilter = tableQuery.filters.createdTime;
    const planCountFilter = tableQuery.filters.planCount;

    if (!nameFilter && !createdTimeFilter && planCountFilter === undefined) {
      return undefined;
    }

    return (project: ProjectTableUi) =>
      (!nameFilter || nameFilter(project)) &&
      matchesDateRangeFromVnString(project.createdTime, createdTimeFilter, {
        withTime: true,
        endOfDayForTo: true,
      }) &&
      (planCountFilter === undefined ||
        Number(project.planCount) === planCountFilter);
  }, [
    tableQuery.filters.name,
    tableQuery.filters.createdTime,
    tableQuery.filters.planCount,
  ]);

  return useMemo(
    () =>
      applyClientQuery(projectsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      projectsUi,
      clientSideQuery,
      capabilities,
      filterFn,
      sortConfig,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
}
