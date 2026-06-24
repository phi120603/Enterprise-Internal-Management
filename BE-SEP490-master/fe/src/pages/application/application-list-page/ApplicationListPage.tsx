import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  ApplicationTable,
  ApplicationCardList,
  ApplicationTableFilter,
  ApplicationTableSort,
} from "@/features/application/components/application";
import {
  useApplicationList,
  useApplicationExport,
} from "@/features/application/hooks/application";
import {
  type ApplicationExportDomain,
  type ApplicationFilters,
  type ApplicationSortField,
  type ApplicationType,
  type ApplicationUi,
  APPLICATION_SORT_CONFIG,
  APPLICATION_STATUS_DOMAIN_TO_UI,
  APPLICATION_TYPE_DOMAIN_TO_UI,
  applicationExcelExportConfig,
  mapApplicationDomainToUi,
} from "@/features/application/entities/application";
import {
  mapApplicationExportError,
  mapApplicationListError,
  canViewApplicationDetail,
  getApplicationDetailPath,
} from "@/features/application/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { type Sort } from "@/types";
import {
  applyClientQuery,
  makeStringFilterFn,
  matchesDateRangeFromVnString,
  reviveDateRangeFromUnknown,
} from "@/utils";
import styles from "./ApplicationListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useMyProfile } from "@/features/account/hooks/profile";

const CK = LOCALE_KEYS.common;
const APP = LOCALE_KEYS.application;

function deserializeApplicationFilters(
  raw: ApplicationFilters,
): ApplicationFilters {
  const canReviewRaw = (raw as Record<string, unknown>).canReview;

  return {
    ...raw,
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

export function ApplicationListPage() {
  const [exportError, setExportError] = useState<string | undefined>();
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
    ApplicationFilters,
    ApplicationSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    deserializeFilters: deserializeApplicationFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useApplicationList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const errorMessage = error ? mapApplicationListError(error) : undefined;

  const applications = response?.applicationList ?? [];
  const detailPerms = response?.perms;

  useEffect(() => {
    if (hasAppliedPermDefaultFiltersRef.current) {
      return;
    }

    if (!detailPerms) {
      return;
    }

    if (detailPerms.enableCreateByFilterAtStart && profileLoading) {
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

    const nextFilters: ApplicationFilters = {
      ...tableQuery.filters,
      canReview: detailPerms.enableCanUserApproveFilterAtStart
        ? true
        : undefined,
      creatorName: detailPerms.enableCreateByFilterAtStart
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
    detailPerms,
    profile?.fullName,
    profileLoading,
    tableQuery.filters,
    tableQuery.updateFilters,
  ]);

  const applicationsUi = useMemo(
    () => applications.map(mapApplicationDomainToUi),
    [applications],
  );

  const filterFn = useMemo(() => {
    const titleFilter = makeStringFilterFn(
      (a: ApplicationUi) => a.title,
      tableQuery.filters.name,
    );
    const creatorFilter = makeStringFilterFn(
      (a: ApplicationUi) => a.createdBy.fullName,
      tableQuery.filters.creatorName,
    );
    const canReviewFilter = tableQuery.filters.canReview;
    const approvalStepFilter = tableQuery.filters.approvalStep;
    const typeFilter = tableQuery.filters.type;
    const statusFilter = tableQuery.filters.status;
    const createdAtFilter = tableQuery.filters.createdAt;

    if (
      !titleFilter &&
      !creatorFilter &&
      canReviewFilter !== true &&
      approvalStepFilter == null &&
      !typeFilter &&
      !statusFilter &&
      !createdAtFilter
    ) {
      return undefined;
    }

    return (a: ApplicationUi) => {
      const typeMatch =
        !typeFilter || a.type === APPLICATION_TYPE_DOMAIN_TO_UI[typeFilter];
      const statusMatch =
        !statusFilter ||
        a.status === APPLICATION_STATUS_DOMAIN_TO_UI[statusFilter];
      const canReviewMatch =
        canReviewFilter !== true || a.canUserApprove === true;
      const approvalStepMatch =
        approvalStepFilter == null || a.approvalStep === approvalStepFilter;
      const dateMatch = matchesDateRangeFromVnString(
        a.createdAt,
        createdAtFilter,
        { endOfDayForTo: true },
      );
      return (
        (!titleFilter || titleFilter(a)) &&
        (!creatorFilter || creatorFilter(a)) &&
        canReviewMatch &&
        approvalStepMatch &&
        typeMatch &&
        statusMatch &&
        dateMatch
      );
    };
  }, [
    tableQuery.filters.name,
    tableQuery.filters.creatorName,
    tableQuery.filters.canReview,
    tableQuery.filters.approvalStep,
    tableQuery.filters.type,
    tableQuery.filters.status,
    tableQuery.filters.createdAt,
  ]);

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(applicationsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig: APPLICATION_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      applicationsUi,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { exportApplications } = useApplicationExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleFilterApply = useCallback(
    (next: ApplicationFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<ApplicationSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleViewDetail = useCallback(
    (id: string, typeKey: ApplicationType) => {
      if (!canViewApplicationDetail(typeKey, detailPerms)) return;

      navigate(getApplicationDetailPath(typeKey, id), {
        state: { from: "applications" },
      });
    },
    [navigate, detailPerms],
  );

  async function handleApplicationExportQuery() {
    const result = await exportApplications();

    if (result.error) {
      setExportError(mapApplicationExportError(result.error));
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
            title={translateKey(APP.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<ApplicationExportDomain>
                getData={handleApplicationExportQuery}
                config={applicationExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError
                      ? mapApplicationExportError(nextError)
                      : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <ApplicationTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <ApplicationTableSort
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
            <ExcelExportButton<ApplicationExportDomain>
              getData={handleApplicationExportQuery}
              config={applicationExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapApplicationExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <ApplicationTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <ApplicationTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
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
        isEmpty={!applications || applications.length === 0}
        emptyMessage={translateKey(APP.errors.emptyList)}
      >
        {showCardView ? (
          <ApplicationCardList
            data={displayData}
            loading={fetching}
            canViewDetail={(item) =>
              canViewApplicationDetail(item.typeKey, detailPerms)
            }
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <ApplicationTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              canViewDetail={(item) =>
                canViewApplicationDetail(item.typeKey, detailPerms)
              }
              onPageChange={tableQuery.setPagination}
              usePagination={capabilities.pagination}
              onViewDetail={handleViewDetail}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
