import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  ReplacementOrderTable,
  ReplacementOrderCardList,
  ReplacementOrderTableFilter,
  ReplacementOrderTableSort,
} from "@/features/application/components/replacement-order";
import {
  useReplacementOrderList,
  useReplacementOrderListDisplay,
} from "@/features/application/hooks/replacement-order";
import {
  type ReplacementOrderBaseFilters,
  type ReplacementOrderBaseSortField,
  QC_BASE_SORT_CONFIG,
} from "@/features/application/entities/replacement-order";
import {
  getListEmptyMessages,
  hasActiveListFilters,
  mapReplacementOrderTableError,
} from "@/features/application/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useCallback, useEffect, useRef } from "react";
import { type Sort } from "@/types";
import styles from "./ReplacementOrderListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useMyProfile } from "@/features/account/hooks/profile";

const QC = LOCALE_KEYS.application.replacementOrder;

export function ReplacementOrderListPage() {
  const navigate = useNavigate();
  const hasAppliedPermDefaultFiltersRef = useRef(false);
  const { profile, loading: profileLoading } = useMyProfile();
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
    ReplacementOrderBaseFilters,
    ReplacementOrderBaseSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, replacementOrders, loading, fetching, error } =
    useReplacementOrderList({
      query: tableQuery.query,
      options: queryOptions,
    });
  const tablePerms = response?.perms;
  const canCreate = response?.perms.canCreate ?? false;
  const canViewDetail = response?.perms.canViewDetail ?? false;

  useEffect(() => {
    if (hasAppliedPermDefaultFiltersRef.current) {
      return;
    }

    if (!tablePerms) {
      return;
    }

    if (tablePerms.enableCreateByFilterAtStart && profileLoading) {
      return;
    }

    const hasActiveFilters = Object.values(tableQuery.filters).some((value) => {
      if (value == null) return false;
      if (typeof value === "string") return value.trim() !== "";
      if (Array.isArray(value)) return value.length > 0;
      if (typeof value === "object") return Object.keys(value).length > 0;
      return true;
    });

    if (hasActiveFilters) {
      hasAppliedPermDefaultFiltersRef.current = true;
      return;
    }

    const nextFilters: ReplacementOrderBaseFilters = {
      ...tableQuery.filters,
      canReview: tablePerms.enableCanUserApproveFilterAtStart
        ? true
        : undefined,
      creatorName: tablePerms.enableCreateByFilterAtStart
        ? (profile?.fullName ?? undefined)
        : tableQuery.filters.creatorName,
    };

    const hasPermDefaults =
      nextFilters.canReview === true ||
      (nextFilters.creatorName != null &&
        nextFilters.creatorName.trim() !== "");

    if (hasPermDefaults) {
      tableQuery.updateFilters(nextFilters);
    }

    hasAppliedPermDefaultFiltersRef.current = true;
  }, [
    profile?.fullName,
    profileLoading,
    tablePerms,
    tableQuery.filters,
    tableQuery.updateFilters,
  ]);
  const errorMessage = error ? mapReplacementOrderTableError(error) : undefined;
  const hasActiveFilters = hasActiveListFilters(tableQuery.filters);

  const { pageEmptyMessage, inlineEmptyMessage } = getListEmptyMessages({
    hasActiveFilters,
    emptyListMessage: translateKey(QC.errors.emptyList),
    noResultsMessage: translateKey(LOCALE_KEYS.common.noResults),
    noDataMessage: translateKey(LOCALE_KEYS.common.noData),
  });

  const { displayData, displayTotal } = useReplacementOrderListDisplay(
    replacementOrders,
    tableQuery,
    clientSideQuery,
    capabilities,
    QC_BASE_SORT_CONFIG,
  );

  const handleViewDetail = (id: string) => {
    if (!canViewDetail) return;
    navigate(ROUTES.application.replacementOrderDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: ReplacementOrderBaseFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<ReplacementOrderBaseSortField>[]) => {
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
            title={translateKey(QC.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton
                to={ROUTES.application.createReplacementOrder.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <ReplacementOrderTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <ReplacementOrderTableSort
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
              <ReplacementOrderTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <ReplacementOrderTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.application.createReplacementOrder.path}
              iconOnly
              disabled={!canCreate}
            />
          </div>
        </div>
      )}

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!replacementOrders || replacementOrders.length === 0}
        emptyMessage={pageEmptyMessage}
      >
        {showCardView ? (
          <ReplacementOrderCardList
            data={displayData}
            loading={fetching}
            emptyMessage={inlineEmptyMessage}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <ReplacementOrderTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              emptyMessage={inlineEmptyMessage}
              canViewDetail={canViewDetail}
              onViewDetail={handleViewDetail}
              onPageChange={tableQuery.setPagination}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
