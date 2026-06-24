import { ALERT_VARIANTS, Alert } from "@/components/composite/feedback/alert";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { AddBulkDataButton } from "@/components/composite/buttons/add-bulk-data-button";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { Card } from "@/components/ui/card";
import { APP_CONFIG } from "@/data/config/app.config";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { FabricTable } from "@/features/tag/components/fabric/fabric-table/FabricTable";
import { FabricCardList } from "@/features/tag/components/fabric";
import { FabricTableFilter } from "@/features/tag/components/fabric/fabric-table/FabricTableFilter";
import { FabricTableSort } from "@/features/tag/components/fabric/fabric-table/FabricTableSort";
import {
  fabricExcelExportConfig,
  type FabricExportDomain,
  type FabricFilters,
  type FabricSortField,
  FABRIC_SORT_CONFIG,
} from "@/features/tag/entities/fabric";
import {
  useFabricExport,
  useFabricListDisplay,
} from "@/features/tag/hooks/fabric";
import { useFabricList } from "@/features/tag/hooks/fabric/useFabricList";
import {
  mapFabricExportError,
  mapFabricTableError,
} from "@/features/tag/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { type Sort } from "@/types";
import { useNavigate } from "react-router-dom";
import { useCallback, useState } from "react";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./FabricListPage.module.css";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

export function FabricListPage() {
  const navigate = useNavigate();
  const [exportError, setExportError] = useState<string | undefined>();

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

  const tableQuery = useTableQuerySearchParams<FabricFilters, FabricSortField>({
    initialFilters: {},
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { fabrics, loading, fetching, error, response } = useFabricList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const errorMessage = error ? mapFabricTableError(error) : undefined;
  const canCreateFabric = response?.perms?.canCreateFabric ?? false;
  const canViewFabricDetail = response?.perms?.canViewFabricDetail ?? false;

  const { displayData, displayTotal } = useFabricListDisplay(
    fabrics,
    tableQuery,
    clientSideQuery,
    capabilities,
    FABRIC_SORT_CONFIG,
  );

  const { exportFabrics } = useFabricExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.fabricCategory.fabricDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<FabricSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: FabricFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  async function handleFabricExportQuery() {
    const result = await exportFabrics();

    if (result.error) {
      setExportError(mapFabricExportError(result.error));
      return undefined;
    }

    if (!result.data || result.data.length === 0) {
      setExportError(translateKey(CK.noExportData));
      return undefined;
    }

    return result.data;
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(TAG.fabric.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<FabricExportDomain>
                getData={handleFabricExportQuery}
                config={fabricExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapFabricExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddBulkDataButton
                to={ROUTES.fabricCategory.bulkCreateFabric.path}
                disabled={!canCreateFabric}
              />
              <AddDataButton
                to={ROUTES.fabricCategory.createFabric.path}
                disabled={!canCreateFabric}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <FabricTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <FabricTableSort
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
          <div className={styles.xsActionsLeft}>
            <ExcelExportButton<FabricExportDomain>
              getData={handleFabricExportQuery}
              config={fabricExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapFabricExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <FabricTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <FabricTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.fabricCategory.createFabric.path}
              disabled={!canCreateFabric}
              iconOnly
            />
            <AddBulkDataButton
              to={ROUTES.fabricCategory.bulkCreateFabric.path}
              disabled={!canCreateFabric}
              iconOnly
            />
          </div>
        </div>
      )}

      {exportError && (
        <Alert variant={ALERT_VARIANTS.error}>{exportError}</Alert>
      )}

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!fabrics || fabrics.length === 0}
        emptyMessage={translateKey(TAG.fabric.errors.emptyList)}
      >
        {showCardView ? (
          <FabricCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            disableViewDetail={!canViewFabricDetail}
          />
        ) : (
          <Card>
            <FabricTable
              data={displayData}
              disableViewDetail={!canViewFabricDetail}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
