import { useMemo } from "react";
import { type Sort, type SortConfig } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  type ClientQueryCapabilities,
  type ClientQueryResult,
} from "@/utils";
import {
  type FabricFilters,
  type FabricTableDomain,
  type FabricTableUi,
  mapFabricTableDomainToUi,
} from "@/features/tag/entities/fabric";

export function useFabricListDisplay(
  data: FabricTableDomain[] | undefined,
  tableQuery: {
    filters: FabricFilters;
    sorts: Sort[];
    page: number;
    pageSize: number;
  },
  clientSideQuery: boolean,
  capabilities: ClientQueryCapabilities,
  sortConfig: SortConfig<string>[],
): ClientQueryResult<FabricTableUi> {
  const fabricsUi = useMemo(
    () => (data ?? []).map(mapFabricTableDomainToUi),
    [data],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (f: FabricTableUi) => f.name,
      tableQuery.filters.name,
    );
    const codeFilter = makeStringFilterFn(
      (f: FabricTableUi) => f.code,
      tableQuery.filters.code,
    );
    const materialFilter = makeStringFilterFn(
      (f: FabricTableUi) => f.material,
      tableQuery.filters.material,
    );

    if (!nameFilter && !codeFilter && !materialFilter) {
      return undefined;
    }

    return (f: FabricTableUi) =>
      (!nameFilter || nameFilter(f)) &&
      (!codeFilter || codeFilter(f)) &&
      (!materialFilter || materialFilter(f));
  }, [
    tableQuery.filters.name,
    tableQuery.filters.code,
    tableQuery.filters.material,
  ]);

  return useMemo(
    () =>
      applyClientQuery(fabricsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      fabricsUi,
      clientSideQuery,
      capabilities,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
      sortConfig,
    ],
  );
}
