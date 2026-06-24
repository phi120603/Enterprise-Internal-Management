import { useCallback } from "react";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { type Sort } from "@/types";
import { Card } from "@/components/ui/card";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DataState } from "@/components/states/DataState";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  type SoftGrnFilters,
  type SoftGrnSortField,
  SOFT_GRN_SORT_CONFIG,
} from "@/features/application/entities/soft-grn";
import {
  useSoftGrnList,
  useSoftGrnListDisplay,
} from "@/features/application/hooks/soft-grn";
import {
  getListEmptyMessages,
  hasActiveListFilters,
  mapSoftGrnTableError,
} from "@/features/application/utils";
import {
  SoftGrnTable,
  SoftGrnCardList,
  SoftGrnTableFilter,
  SoftGrnTableSort,
} from "@/features/application/components/soft-grn";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useMyProfile } from "@/features/account/hooks/profile";

import styles from "./SoftGrnListPage.module.css";

const GRN = LOCALE_KEYS.application.softGrn;

export function SoftGrnListPage() {
  const navigate = useNavigate();
  const hasAppliedPermDefaultFiltersRef = useRef(false);
  const { profile, loading: profileLoading } = useMyProfile();
  const showIconButton = useIconButton();
  const showCardView = useListCardView();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const clientSideQuery = APP_CONFIG.features.clientSideQuery;
  const capabilities = APP_CONFIG.query.capabilities;

  const queryOptions = clientSideQuery
    ? ({ pagination: false, filters: false, sorts: false } as const)
    : capabilities;

  const useTableActions = capabilities.filters || capabilities.sorts;

  const tableQuery = useTableQuerySearchParams<
    SoftGrnFilters,
    SoftGrnSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, softGrns, loading, fetching, error } = useSoftGrnList({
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

    const nextFilters: SoftGrnFilters = {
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

  const errorMessage = error ? mapSoftGrnTableError(error) : undefined;
  const hasActiveFilters = hasActiveListFilters(tableQuery.filters);

  const { pageEmptyMessage, inlineEmptyMessage } = getListEmptyMessages({
    hasActiveFilters,
    emptyListMessage: translateKey(GRN.errors.emptyList),
    noResultsMessage: translateKey(LOCALE_KEYS.common.noResults),
    noDataMessage: translateKey(LOCALE_KEYS.common.noData),
  });

  const { displayData, displayTotal } = useSoftGrnListDisplay(
    softGrns,
    tableQuery,
    clientSideQuery,
    capabilities,
    SOFT_GRN_SORT_CONFIG,
  );

  const handleViewDetail = useCallback(
    (id: string) => {
      if (!canViewDetail) return;
      navigate(ROUTES.application.softGrnDetail.to(id));
    },
    [canViewDetail, navigate],
  );

  const handleSortApply = useCallback(
    (next: Sort<SoftGrnSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: SoftGrnFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(GRN.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton
                to={ROUTES.application.createSoftGrn.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <SoftGrnTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <SoftGrnTableSort
                  sorts={tableQuery.sorts}
                  onApply={handleSortApply}
                  autoApply={useAutoApplySorts}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {showIconButton && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <SoftGrnTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <SoftGrnTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.application.createSoftGrn.path}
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
        isEmpty={!softGrns || softGrns.length === 0}
        emptyMessage={pageEmptyMessage}
      >
        {showCardView ? (
          <SoftGrnCardList
            data={displayData}
            loading={fetching}
            emptyMessage={inlineEmptyMessage}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <SoftGrnTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              emptyMessage={inlineEmptyMessage}
              canViewDetail={canViewDetail}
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
