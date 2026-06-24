import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  ProposalTable,
  ProposalCardList,
  ProposalTableFilter,
  ProposalTableSort,
} from "@/features/application/components/proposal";
import {
  useProposalList,
  useProposalListDisplay,
  useProposalExport,
} from "@/features/application/hooks/proposal";
import {
  type ProposalExportDomain,
  type ProposalFilters,
  type ProposalSortField,
  PROPOSAL_SORT_CONFIG,
  proposalExcelExportConfig,
} from "@/features/application/entities/proposal";
import {
  mapProposalExportError,
  mapProposalTableError,
} from "@/features/application/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import styles from "./ProposalListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";

import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import { useMyProfile } from "@/features/account/hooks/profile";

const CK = LOCALE_KEYS.common;

function deserializeProposalFilters(raw: ProposalFilters): ProposalFilters {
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
const APP = LOCALE_KEYS.application.proposal;

export function ProposalListPage() {
  const navigate = useNavigate();
  const [exportError, setExportError] = useState<string | undefined>();
  const hasAppliedPermDefaultFiltersRef = useRef(false);
  const { profile, loading: profileLoading } = useMyProfile();
  const { backHref, backText } = useApplicationBackNav(
    ROUTES.home.path,
    MESSAGES.navigation.backToOverview,
  );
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
    ProposalFilters,
    ProposalSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdAt", direction: "desc" }],
    deserializeFilters: deserializeProposalFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useProposalList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const proposals = response?.proposalList ?? [];
  const tablePerms = response?.perms;
  const canViewDetail = response?.perms.canViewDetail ?? false;
  const errorMessage = error ? mapProposalTableError(error) : undefined;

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

    const nextFilters: ProposalFilters = {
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

  const { displayData, displayTotal } = useProposalListDisplay(
    proposals ?? [],
    tableQuery,
    clientSideQuery,
    capabilities,
    PROPOSAL_SORT_CONFIG,
  );

  const { exportProposals } = useProposalExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    if (!canViewDetail) return;

    navigate(
      `${ROUTES.application.proposalDetail.to(id)}?lookupBy=applicationId`,
    );
  };

  const handleFilterApply = useCallback(
    (next: ProposalFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<ProposalSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleProposalExportQuery() {
    const result = await exportProposals();

    if (result.error) {
      setExportError(mapProposalExportError(result.error));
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
            backText={backText}
            backHref={backHref}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<ProposalExportDomain>
                getData={handleProposalExportQuery}
                config={proposalExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapProposalExportError(nextError) : undefined,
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
                <ProposalTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <ProposalTableSort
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
            <ExcelExportButton<ProposalExportDomain>
              getData={handleProposalExportQuery}
              config={proposalExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapProposalExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <ProposalTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <ProposalTableSort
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
        isEmpty={!proposals || proposals.length === 0}
        emptyMessage={translateKey(APP.errors.emptyList)}
      >
        {showCardView ? (
          <ProposalCardList
            data={displayData}
            loading={fetching}
            canViewDetail={canViewDetail}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <ProposalTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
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
