import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { Card } from "@/components/ui/card";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  OutboundNoteTable,
  OutboundNoteCardList,
  OutboundNoteTableFilter,
  OutboundNoteTableSort,
} from "@/features/application/components/outbound-note";
import {
  useOutboundNoteList,
  useOutboundNoteListDisplay,
} from "@/features/application/hooks/outbound-note";
import {
  type OutboundNoteBaseFilters,
  type OutboundNoteBaseSortField,
  OUTBOUND_NOTE_BASE_SORT_CONFIG,
} from "@/features/application/entities/outbound-note";
import {
  getListEmptyMessages,
  hasActiveListFilters,
} from "@/features/application/utils";
import { mapOutboundNoteTableError } from "@/features/application/utils/map-error/mapOutboundNoteError";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useCallback, useEffect, useRef } from "react";
import { type Sort } from "@/types";
import styles from "./OutboundNoteListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useMyProfile } from "@/features/account/hooks/profile";

const OBN = LOCALE_KEYS.application.outboundNote;

export function OutboundNoteListPage() {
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
    OutboundNoteBaseFilters,
    OutboundNoteBaseSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, outboundNotes, loading, fetching, error } =
    useOutboundNoteList({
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

    const nextFilters: OutboundNoteBaseFilters = {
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

  const errorMessage = error ? mapOutboundNoteTableError(error) : undefined;
  const hasActiveFilters = hasActiveListFilters(tableQuery.filters);

  const { pageEmptyMessage, inlineEmptyMessage } = getListEmptyMessages({
    hasActiveFilters,
    emptyListMessage: translateKey(OBN.errors.emptyList),
    noResultsMessage: translateKey(LOCALE_KEYS.common.noResults),
    noDataMessage: translateKey(LOCALE_KEYS.common.noData),
  });

  const { displayData, displayTotal } = useOutboundNoteListDisplay(
    outboundNotes,
    tableQuery,
    clientSideQuery,
    capabilities,
    OUTBOUND_NOTE_BASE_SORT_CONFIG,
  );

  const handleViewDetail = (id: string) => {
    if (!canViewDetail) return;
    navigate(ROUTES.application.outboundNoteDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: OutboundNoteBaseFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<OutboundNoteBaseSortField>[]) => {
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
            title={translateKey(OBN.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton
                to={ROUTES.application.createOutboundNote.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <OutboundNoteTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <OutboundNoteTableSort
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
              <OutboundNoteTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <OutboundNoteTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.application.createOutboundNote.path}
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
        isEmpty={!outboundNotes || outboundNotes.length === 0}
        emptyMessage={pageEmptyMessage}
      >
        {showCardView ? (
          <OutboundNoteCardList
            data={displayData}
            loading={fetching}
            emptyMessage={inlineEmptyMessage}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <OutboundNoteTable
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
