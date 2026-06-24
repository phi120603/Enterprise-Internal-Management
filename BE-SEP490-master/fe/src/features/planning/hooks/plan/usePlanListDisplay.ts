import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type PlanFilters,
  type PlanTableDomain,
  type PlanTableUi,
  mapPlanTableDomainToUi,
} from "@/features/planning/entities/plan";

export function usePlanListDisplay(
  data: PlanTableDomain[] | undefined,
  tableQuery: {
    filters: PlanFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<PlanTableUi> {
  const plansUi = useMemo(
    () => (data ?? []).map(mapPlanTableDomainToUi),
    [data],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (plan: PlanTableUi) => plan.name,
      tableQuery.filters.name,
    );
    const fullNameFilter = makeStringFilterFn(
      (plan: PlanTableUi) => plan.fullName,
      tableQuery.filters.fullName,
    );

    if (!nameFilter && !fullNameFilter) {
      return undefined;
    }

    return (plan: PlanTableUi) =>
      (!nameFilter || nameFilter(plan)) &&
      (!fullNameFilter || fullNameFilter(plan));
  }, [tableQuery.filters.name, tableQuery.filters.fullName]);

  return useMemo(
    () =>
      applyClientQuery(plansUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      plansUi,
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
