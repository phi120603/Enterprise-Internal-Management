import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  VendorTable,
  VendorCardList,
  VendorTableFilter,
  VendorTableSort,
} from "@/features/system/components/vendor";
import { useVendorList, useVendorExport } from "@/features/system/hooks/vendor";
import {
  type VendorExportDomain,
  type VendorFilters,
  type VendorSortField,
  type VendorTableUi,
  VENDOR_SORT_CONFIG,
  VENDOR_STATUS_DOMAIN_TO_UI,
  VENDOR_TYPE_DOMAIN_TO_UI,
  vendorExcelConfig,
  mapVendorTableDomainToUi,
} from "@/entities/vendor";
import {
  mapVendorExportError,
  mapVendorTableError,
} from "@/features/system/utils/vendor";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import { type Sort } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromDateString,
  reviveDateRangeFromUnknown,
} from "@/utils";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./VendorListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const BOD = LOCALE_KEYS.bod;

function deserializeVendorFilters(raw: VendorFilters): VendorFilters {
  return {
    ...raw,
    createdAt: reviveDateRangeFromUnknown(raw.createdAt, {
      rejectInvalidBounds: true,
    }),
  };
}

export function VendorListPage() {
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

  const tableQuery = useTableQuerySearchParams<VendorFilters, VendorSortField>({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    deserializeFilters: deserializeVendorFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useVendorList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const vendors = response?.page.items ?? [];
  const perms = response?.perms ?? null;
  const serverTotal = response?.page.total ?? 0;
  const errorMessage = error ? mapVendorTableError(error) : undefined;
  const vendorsUi = useMemo(
    () => vendors.map(mapVendorTableDomainToUi),
    [vendors],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (v: VendorTableUi) => v.name,
      tableQuery.filters.name,
    );
    const typeFilter = tableQuery.filters.type;
    const statusFilter = tableQuery.filters.status;
    const createdAtFilter = tableQuery.filters.createdAt;

    if (!nameFilter && !typeFilter && !statusFilter && !createdAtFilter) {
      return undefined;
    }

    return (v: VendorTableUi) =>
      (!nameFilter || nameFilter(v)) &&
      (!typeFilter || v.type === VENDOR_TYPE_DOMAIN_TO_UI[typeFilter]) &&
      (!statusFilter ||
        v.status === VENDOR_STATUS_DOMAIN_TO_UI[statusFilter]) &&
      matchesDateRangeFromDateString(v.createdAt, createdAtFilter, {
        endOfDayForTo: true,
      });
  }, [
    tableQuery.filters.name,
    tableQuery.filters.type,
    tableQuery.filters.status,
    tableQuery.filters.createdAt,
  ]);

  const { displayData, displayTotal: clientDisplayTotal } = useMemo(
    () =>
      applyClientQuery(vendorsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig: VENDOR_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      vendorsUi,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
  const displayTotal = clientSideQuery ? clientDisplayTotal : serverTotal;

  const { exportVendors } = useVendorExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.system.vendorDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: VendorFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<VendorSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleVendorExportQuery() {
    const result = await exportVendors();

    if (result.error) {
      setExportError(mapVendorExportError(result.error));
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
            title={translateKey(BOD.vendor.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<VendorExportDomain>
                getData={handleVendorExportQuery}
                config={vendorExcelConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapVendorExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          <div className={styles.mainActions}>
            {!loading &&
              !error &&
              !showIconButton &&
              perms?.canCreate !== false && (
                <AddDataButton
                  to={ROUTES.system.createVendor.path}
                  label={translateKey(BOD.vendor.actions.create)}
                />
              )}
          </div>

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <VendorTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <VendorTableSort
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
            <ExcelExportButton<VendorExportDomain>
              getData={handleVendorExportQuery}
              config={vendorExcelConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapVendorExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <VendorTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <VendorTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            {perms?.canCreate !== false && (
              <AddDataButton to={ROUTES.system.createVendor.path} iconOnly />
            )}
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
        isEmpty={vendors.length === 0}
        emptyMessage={translateKey(BOD.vendor.errors.emptyList)}
      >
        {showCardView ? (
          <VendorCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            canViewDetail={perms?.canViewDetail}
          />
        ) : (
          <Card>
            <VendorTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              canViewDetail={perms?.canViewDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
