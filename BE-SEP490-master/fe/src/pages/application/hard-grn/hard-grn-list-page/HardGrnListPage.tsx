import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  HardGrnTable,
  HardGrnCardList,
  HardGrnTableFilter,
  HardGrnTableSort,
} from "@/features/application/components/hard-grn";
import {
  useHardGrnList,
  useHardGrnListDisplay,
} from "@/features/application/hooks/hard-grn";
import {
  type HardGrnBaseFilters,
  type HardGrnBaseSortField,
  HARD_GRN_BASE_SORT_CONFIG,
} from "@/features/application/entities/hard-grn";
import {
  getListEmptyMessages,
  hasActiveListFilters,
  mapHardGrnTableError,
} from "@/features/application/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useCallback, useEffect, useRef } from "react";
import { type Sort } from "@/types";
import styles from "./HardGrnListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useMyProfile } from "@/features/account/hooks/profile";

const QC = LOCALE_KEYS.application.hardGrn;

export function HardGrnListPage() {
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
    HardGrnBaseFilters,
    HardGrnBaseSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, hardGrns, loading, fetching, error } = useHardGrnList({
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

    const nextFilters: HardGrnBaseFilters = {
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
  const errorMessage = error ? mapHardGrnTableError(error) : undefined;
  const hasActiveFilters = hasActiveListFilters(tableQuery.filters);

  const { pageEmptyMessage, inlineEmptyMessage } = getListEmptyMessages({
    hasActiveFilters,
    emptyListMessage: translateKey(QC.errors.emptyList),
    noResultsMessage: translateKey(LOCALE_KEYS.common.noResults),
    noDataMessage: translateKey(LOCALE_KEYS.common.noData),
  });

  const { displayData, displayTotal } = useHardGrnListDisplay(
    hardGrns,
    tableQuery,
    clientSideQuery,
    capabilities,
    HARD_GRN_BASE_SORT_CONFIG,
  );

  const handleViewDetail = (id: string) => {
    if (!canViewDetail) return;
    navigate(ROUTES.application.hardGrnDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: HardGrnBaseFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<HardGrnBaseSortField>[]) => {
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
                to={ROUTES.application.createHardGrn.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <HardGrnTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <HardGrnTableSort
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
              <HardGrnTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <HardGrnTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.application.createHardGrn.path}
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
        isEmpty={!hardGrns || hardGrns.length === 0}
        emptyMessage={pageEmptyMessage}
      >
        {showCardView ? (
          <HardGrnCardList
            data={displayData}
            loading={fetching}
            emptyMessage={inlineEmptyMessage}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <HardGrnTable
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
