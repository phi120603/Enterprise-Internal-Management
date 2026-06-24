import { Card } from "@/components/ui/card";
import {
  RecordTable,
  RecordCardList,
  RecordTableSort,
  RecordTableFilter,
} from "@/features/application/components/record";
import {
  useRecordList,
  useRecordListDisplay,
  useRecordExport,
} from "@/features/application/hooks/record";
import {
  type RecordFilters,
  type RecordSortField,
  type RecordExportDomain,
  RECORD_SORT_CONFIG,
  recordExcelExportConfig,
} from "@/features/application/entities/record";
import {
  mapRecordExportError,
  mapRecordTableError,
  getListEmptyMessages,
  hasActiveListFilters,
} from "@/features/application/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { BREAKPOINT_TRIGGERS } from "@/data/constants/ui/layout";
import styles from "./RecordListPage.module.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useBreakpoint, useIconButton } from "@/hooks/ui";
import { useMyProfile } from "@/features/account/hooks/profile";

const CK = LOCALE_KEYS.common;

function deserializeRecordFilters(raw: RecordFilters): RecordFilters {
  const legacyName = (raw as Record<string, unknown>).name;
  const canReviewRaw = (raw as Record<string, unknown>).canReview;

  return {
    ...raw,
    title:
      raw.title ?? (typeof legacyName === "string" ? legacyName : undefined),
    createdAt: reviveDateRangeFromUnknown(raw.createdAt, {
      rejectInvalidBounds: true,
    }),
    canReview:
      canReviewRaw === true || canReviewRaw === "true"
        ? true
        : canReviewRaw === false || canReviewRaw === "false"
          ? false
          : undefined,
    approvalStep:
      typeof raw.approvalStep === "number"
        ? raw.approvalStep
        : raw.approvalStep !== undefined
          ? Number(raw.approvalStep)
          : undefined,
  };
}
const RECORD = LOCALE_KEYS.application.record;

export function RecordListPage() {
  const navigate = useNavigate();
  const [exportError, setExportError] = useState<string | undefined>();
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
  const showCardView = useBreakpoint(BREAKPOINT_TRIGGERS.recordListCardView);
  const tableQuery = useTableQuerySearchParams<RecordFilters, RecordSortField>({
    initialFilters: {},
    initialSorts: [{ field: "applicationCreatedAt", direction: "desc" }],
    deserializeFilters: deserializeRecordFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useRecordList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const records = response?.recordList ?? [];
  const tablePerms = response?.perms;
  const canCreate = response?.perms.canCreate ?? false;
  const canViewDetail = response?.perms.canViewDetail ?? false;
  const errorMessage = error ? mapRecordTableError(error) : undefined;
  const hasActiveFilters = hasActiveListFilters(tableQuery.filters);

  const { pageEmptyMessage, inlineEmptyMessage } = getListEmptyMessages({
    hasActiveFilters,
    emptyListMessage: translateKey(RECORD.errors.emptyList),
    noResultsMessage: translateKey(CK.noResults),
    noDataMessage: translateKey(CK.noData),
  });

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

    if (hasActiveFilters) {
      hasAppliedPermDefaultFiltersRef.current = true;
      return;
    }

    const nextFilters: RecordFilters = {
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
    hasActiveFilters,
    tablePerms,
    tableQuery.filters,
    tableQuery.updateFilters,
  ]);

  const { displayData, displayTotal } = useRecordListDisplay(
    records,
    tableQuery,
    clientSideQuery,
    capabilities,
    RECORD_SORT_CONFIG,
  );

  const { exportRecords } = useRecordExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    if (!canViewDetail) return;
    navigate(ROUTES.application.recordDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<RecordSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: RecordFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  async function handleRecordExportQuery() {
    const result = await exportRecords();

    if (result.error) {
      setExportError(mapRecordExportError(result.error));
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
            title={translateKey(RECORD.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<RecordExportDomain>
                getData={handleRecordExportQuery}
                config={recordExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapRecordExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton
                to={ROUTES.application.createRecord.path}
                disabled={!canCreate}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <RecordTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <RecordTableSort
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
            <ExcelExportButton<RecordExportDomain>
              getData={handleRecordExportQuery}
              config={recordExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapRecordExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <RecordTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <RecordTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.application.createRecord.path}
              iconOnly
              disabled={!canCreate}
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
        isEmpty={!records || records.length === 0}
        emptyMessage={pageEmptyMessage}
      >
        {showCardView ? (
          <RecordCardList
            data={displayData}
            loading={fetching}
            emptyMessage={inlineEmptyMessage}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <RecordTable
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
