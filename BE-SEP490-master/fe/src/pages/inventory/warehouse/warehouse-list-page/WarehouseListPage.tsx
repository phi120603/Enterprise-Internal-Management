import { Card } from "@/components/ui/card";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  WarehouseTable,
  WarehouseTableFilter,
  WarehouseTableSort,
  WarehouseCardList,
} from "@/features/inventory/components/warehouse";
import {
  useWarehouseList,
  useWarehouseListDisplay,
} from "@/features/inventory/hooks/warehouse";
import {
  type WarehouseFilters,
  type WarehouseSortField,
  WAREHOUSE_SORT_CONFIG,
} from "@/entities/warehouse";
import { mapWarehouseTableError } from "@/features/inventory/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import { type Sort } from "@/types";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./WarehouseListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

export function WarehouseListPage() {
  const navigate = useNavigate();

  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const clientSideQuery = APP_CONFIG.features.clientSideQuery;
  const capabilities = APP_CONFIG.query.capabilities;

  const queryOptions = clientSideQuery
    ? ({ pagination: false, filters: false, sorts: false } as const)
    : capabilities;

  const useTableActions = capabilities.filters || capabilities.sorts;
  const showIconButton = useIconButton();
  const showCardView = useListCardView();

  const tableQuery = useTableQuerySearchParams<
    WarehouseFilters,
    WarehouseSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useWarehouseList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const warehouses = response?.page.items ?? [];
  const total = response?.page.total ?? 0;
  const canCreate = response?.perms.canCreate ?? false;
  const canViewDetail = response?.perms.canViewDetail ?? false;
  const errorMessage = error ? mapWarehouseTableError(error) : undefined;

  const { displayData, displayTotal } = useWarehouseListDisplay(
    warehouses,
    total,
    tableQuery,
    clientSideQuery,
    capabilities,
    WAREHOUSE_SORT_CONFIG,
  );

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.inventory.warehouseDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: WarehouseFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<WarehouseSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(INV.warehouse.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && !APP_CONFIG.prototype.hideCreateWarehouse && (
            <div className={styles.mainActions}>
              <AddDataButton
                to={ROUTES.inventory.createWarehouse.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <WarehouseTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <WarehouseTableSort
                  sorts={tableQuery.sorts}
                  onApply={handleSortApply}
                  autoApply={useAutoApplySorts}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {showIconButton && !loading && !error && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <WarehouseTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <WarehouseTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            {!APP_CONFIG.prototype.hideCreateWarehouse && (
              <AddDataButton
                to={ROUTES.inventory.createWarehouse.path}
                iconOnly
                disabled={!canCreate}
              />
            )}
          </div>
        </div>
      )}

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!warehouses || warehouses.length === 0}
        emptyMessage={translateKey(INV.warehouse.errors.emptyList)}
      >
        {showCardView ? (
          <WarehouseCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            viewDetailDisabled={!canViewDetail}
          />
        ) : (
          <Card>
            <WarehouseTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              viewDetailDisabled={!canViewDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
