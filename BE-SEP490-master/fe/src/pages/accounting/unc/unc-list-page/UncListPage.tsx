import { Card } from "@/components/ui/card";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  UncTable,
  UncCardList,
  UncTableFilter,
  UncTableSort,
} from "@/features/accounting/components/unc";
import { useUncList, useUncExport } from "@/features/accounting/hooks/unc";
import {
  type UncExportDomain,
  type UncFilters,
  type UncSortField,
  UNC_SORT_CONFIG,
  mapUncTableDomainToUi,
  uncExcelExportConfig,
} from "@/features/accounting/entities/unc";
import {
  mapUncExportError,
  mapUncTableError,
} from "@/features/accounting/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import { type Sort } from "@/types";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import styles from "./UncListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function UncListPage() {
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

  const tableQuery = useTableQuerySearchParams<UncFilters, UncSortField>({
    initialFilters: {},
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { uncs, loading, fetching, error } = useUncList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const errorMessage = error ? mapUncTableError(error) : undefined;
  const uncsUi = useMemo(() => (uncs ?? []).map(mapUncTableDomainToUi), [uncs]);

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(uncsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn: makeStringFilterFn((u) => u.uncCode, tableQuery.filters.name),
        sortConfig: UNC_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      uncsUi,
      tableQuery.filters,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { exportUncs } = useUncExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.accounting.uncDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: UncFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<UncSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleUncExportQuery() {
    const result = await exportUncs();

    if (result.error) {
      setExportError(mapUncExportError(result.error));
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
            title={translateKey(ACC.unc.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<UncExportDomain>
                getData={handleUncExportQuery}
                config={uncExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapUncExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton to={ROUTES.accounting.createUnc.path} />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <UncTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <UncTableSort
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
            <ExcelExportButton<UncExportDomain>
              getData={handleUncExportQuery}
              config={uncExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapUncExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <UncTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <UncTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton to={ROUTES.accounting.createUnc.path} iconOnly />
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
        isEmpty={!uncs || uncs.length === 0}
        emptyMessage={translateKey(ACC.unc.errors.emptyList)}
      >
        {showCardView ? (
          <UncCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <UncTable
              data={displayData}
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
