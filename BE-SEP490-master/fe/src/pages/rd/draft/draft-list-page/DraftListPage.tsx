import {
  DraftDataView,
  DraftTableFilter,
  DraftTableSort,
} from "@/features/rd/components/draft";
import { useDraftList, useDraftListDisplay } from "@/features/rd/hooks/draft";
import {
  type DraftFilters,
  type DraftSortField,
  type DraftExportDomain,
  DRAFT_SORT_CONFIG,
  mapDraftTableDomainToUi,
  draftExcelExportConfig,
} from "@/entities/draft";
import { mapDraftExportError, mapDraftTableError } from "@/features/rd/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { AddBulkDataButton } from "@/components/composite/buttons/add-bulk-data-button";
import styles from "./DraftListPage.module.css";
import { useCallback, useMemo, useState } from "react";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { useDraftExport } from "@/features/rd/hooks/draft/useDraftExport";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

function deserializeDraftFilters(raw: DraftFilters): DraftFilters {
  const rawVersion = (raw as { version?: unknown }).version;
  const version =
    typeof rawVersion === "number"
      ? rawVersion
      : typeof rawVersion === "string" && rawVersion.trim() !== ""
        ? Number(rawVersion)
        : undefined;

  return {
    ...raw,
    version: Number.isFinite(version) ? version : undefined,
    updateAt: reviveDateRangeFromUnknown(raw.updateAt),
  };
}

export function DraftListPage() {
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

  const tableQuery = useTableQuerySearchParams<DraftFilters, DraftSortField>({
    initialFilters: {},
    initialSorts: [{ field: "updateAt", direction: "desc" }],
    deserializeFilters: deserializeDraftFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useDraftList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const drafts = response?.draftList ?? [];
  const canCreateDraft = response?.perms.canCreateDraft ?? false;
  const canViewDraftDetail = response?.perms.canViewDraftDetail ?? false;
  const errorMessage = error ? mapDraftTableError(error) : undefined;
  const draftsUi = useMemo(
    () => (drafts ?? []).map(mapDraftTableDomainToUi),
    [drafts],
  );

  const { displayData, displayTotal } = useDraftListDisplay(
    draftsUi,
    tableQuery,
    clientSideQuery,
    capabilities,
    DRAFT_SORT_CONFIG,
  );

  const { exportDrafts } = useDraftExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.rd.draftDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<DraftSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery],
  );

  const handleFilterApply = useCallback(
    (next: DraftFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery],
  );

  async function handleDraftExportQuery() {
    const result = await exportDrafts();

    if (result.error) {
      setExportError(mapDraftExportError(result.error));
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
            title={translateKey(RD.draft.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<DraftExportDomain>
                getData={handleDraftExportQuery}
                config={draftExcelExportConfig}
                onError={(error) =>
                  setExportError(error ? mapDraftExportError(error) : undefined)
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddBulkDataButton
                to={ROUTES.rd.bulkCreateDraft.path}
                disabled={!canCreateDraft}
              />

              <AddDataButton
                to={ROUTES.rd.createDraft.path}
                disabled={!canCreateDraft}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <DraftTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <DraftTableSort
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
            <ExcelExportButton<DraftExportDomain>
              getData={handleDraftExportQuery}
              config={draftExcelExportConfig}
              iconOnly
              onError={(error) =>
                setExportError(error ? mapDraftExportError(error) : undefined)
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <DraftTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <DraftTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.rd.createDraft.path}
              iconOnly
              disabled={!canCreateDraft}
            />
            <AddBulkDataButton
              to={ROUTES.rd.bulkCreateDraft.path}
              iconOnly
              disabled={!canCreateDraft}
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
        isEmpty={!drafts || drafts.length === 0}
        emptyMessage={translateKey(RD.draft.errors.emptyList)}
      >
        <DraftDataView
          data={displayData}
          total={displayTotal}
          page={tableQuery.page}
          pageSize={tableQuery.pageSize}
          loading={fetching}
          onPageChange={tableQuery.setPagination}
          onViewDetail={handleViewDetail}
          viewDetailDisabled={!canViewDraftDetail}
          usePagination={capabilities.pagination}
        />
      </DataState>
    </section>
  );
}
