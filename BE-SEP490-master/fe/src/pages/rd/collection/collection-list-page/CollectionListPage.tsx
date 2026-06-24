import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { AddBulkDataButton } from "@/components/composite/buttons/add-bulk-data-button";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  CollectionTable,
  CollectionCardList,
  CollectionTableFilter,
  CollectionTableSort,
} from "@/components/domain/collection";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  useCollectionList,
  useCollectionListDisplay,
  useCollectionExport,
} from "@/features/rd/hooks/collection";
import {
  type CollectionExportDomain,
  type CollectionFilters,
  type CollectionSortField,
  COLLECTION_SORT_CONFIG,
  mapCollectionTableDomainToUi,
  collectionExcelExportConfig,
} from "@/entities/collection";
import {
  mapCollectionExportError,
  mapCollectionTableError,
} from "@/features/rd/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import styles from "./CollectionListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

function deserializeCollectionFilters(
  raw: CollectionFilters,
): CollectionFilters {
  return {
    ...raw,
    updateAt: reviveDateRangeFromUnknown(raw.updateAt),
  };
}

export function CollectionListPage() {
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
    CollectionFilters,
    CollectionSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "updateAt", direction: "desc" }],
    deserializeFilters: deserializeCollectionFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useCollectionList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const collections = response?.collectionList ?? [];
  const canCreateCollection = response?.perms.canCreateCollection ?? false;
  const canViewCollectionDetail =
    response?.perms.canViewCollectionDetail ?? false;
  const errorMessage = error ? mapCollectionTableError(error) : undefined;
  const collectionsUi = useMemo(
    () => (collections ?? []).map(mapCollectionTableDomainToUi),
    [collections],
  );

  const { displayData, displayTotal } = useCollectionListDisplay(
    collectionsUi,
    tableQuery,
    clientSideQuery,
    capabilities,
    COLLECTION_SORT_CONFIG,
  );

  const { exportCollections } = useCollectionExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.rd.collectionDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<CollectionSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: CollectionFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  async function handleCollectionExportQuery() {
    const result = await exportCollections();

    if (result.error) {
      setExportError(mapCollectionExportError(result.error));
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
            title={translateKey(RD.collection.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<CollectionExportDomain>
                getData={handleCollectionExportQuery}
                config={collectionExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapCollectionExportError(nextError) : undefined,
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
                to={ROUTES.rd.bulkCreateCollection.path}
                disabled={!canCreateCollection}
              />

              <AddDataButton
                to={ROUTES.rd.createCollection.path}
                disabled={!canCreateCollection}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <CollectionTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <CollectionTableSort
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
            <ExcelExportButton<CollectionExportDomain>
              getData={handleCollectionExportQuery}
              config={collectionExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapCollectionExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <CollectionTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <CollectionTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.rd.createCollection.path}
              iconOnly
              disabled={!canCreateCollection}
            />
            <AddBulkDataButton
              to={ROUTES.rd.bulkCreateCollection.path}
              iconOnly
              disabled={!canCreateCollection}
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
        isEmpty={!collections || collections.length === 0}
        emptyMessage={translateKey(RD.collection.errors.emptyList)}
      >
        {showCardView ? (
          <CollectionCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            disableViewDetail={!canViewCollectionDetail}
          />
        ) : (
          <Card>
            <CollectionTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              disableViewDetail={!canViewCollectionDetail}
              getDetailHref={(id) => ({
                to: ROUTES.rd.collectionDetail.to(id),
              })}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
