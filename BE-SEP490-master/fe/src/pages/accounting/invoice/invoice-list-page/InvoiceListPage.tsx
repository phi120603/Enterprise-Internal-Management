import { Card } from "@/components/ui/card";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  InvoiceTable,
  InvoiceCardList,
  InvoiceTableFilter,
  InvoiceTableSort,
} from "@/features/accounting/components/invoice";
import {
  useInvoiceList,
  useInvoiceExport,
} from "@/features/accounting/hooks/invoice";
import {
  type InvoiceExportDomain,
  type InvoiceFilters,
  type InvoiceSortField,
  INVOICE_SORT_CONFIG,
  mapInvoiceTableDomainToUi,
  invoiceExcelExportConfig,
} from "@/features/accounting/entities/invoice";
import {
  mapInvoiceExportError,
  mapInvoiceTableError,
} from "@/features/accounting/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import { type Sort } from "@/types";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import styles from "./InvoiceListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function InvoiceListPage() {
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

  const tableQuery = useTableQuerySearchParams<
    InvoiceFilters,
    InvoiceSortField
  >({
    initialFilters: {},
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { invoices, loading, fetching, error } = useInvoiceList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const errorMessage = error ? mapInvoiceTableError(error) : undefined;
  const invoicesUi = useMemo(
    () => (invoices ?? []).map(mapInvoiceTableDomainToUi),
    [invoices],
  );

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(invoicesUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn: makeStringFilterFn(
          (i) => i.partnerName,
          tableQuery.filters.name,
        ),
        sortConfig: INVOICE_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      invoicesUi,
      tableQuery.filters,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { exportInvoices } = useInvoiceExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.accounting.invoiceDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: InvoiceFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<InvoiceSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleInvoiceExportQuery() {
    const result = await exportInvoices();

    if (result.error) {
      setExportError(mapInvoiceExportError(result.error));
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
            title={translateKey(ACC.invoice.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<InvoiceExportDomain>
                getData={handleInvoiceExportQuery}
                config={invoiceExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapInvoiceExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton to={ROUTES.accounting.createInvoice.path} />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <InvoiceTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <InvoiceTableSort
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
            <ExcelExportButton<InvoiceExportDomain>
              getData={handleInvoiceExportQuery}
              config={invoiceExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapInvoiceExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <InvoiceTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <InvoiceTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton to={ROUTES.accounting.createInvoice.path} iconOnly />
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
        isEmpty={!invoices || invoices.length === 0}
        emptyMessage={translateKey(ACC.invoice.errors.emptyList)}
      >
        {showCardView ? (
          <InvoiceCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <InvoiceTable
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
