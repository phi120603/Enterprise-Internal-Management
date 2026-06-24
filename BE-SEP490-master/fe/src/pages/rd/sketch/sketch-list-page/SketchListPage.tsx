import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  SketchTable,
  SketchCardList,
  SketchTableFilter,
  SketchTableSort,
} from "@/features/rd/components/sketch";
import {
  useSketchList,
  useSketchListDisplay,
  useSketchExport,
} from "@/features/rd/hooks/sketch";
import {
  type SketchExportDomain,
  type SketchFilters,
  type SketchSortField,
  SKETCH_SORT_CONFIG,
  mapSketchTableDomainToUi,
  sketchExcelExportConfig,
} from "@/entities/sketch";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import { mapSketchExportError, mapSketchTableError } from "@/features/rd/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import styles from "./SketchListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { AddBulkDataButton } from "@/components/composite/buttons/add-bulk-data-button/AddBulkDataButton";
import { useIconButton, useListCardView } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

function deserializeSketchFilters(raw: SketchFilters): SketchFilters {
  const rawVersionNo = (raw as { versionNo?: unknown }).versionNo;
  const versionNo =
    typeof rawVersionNo === "number"
      ? rawVersionNo
      : typeof rawVersionNo === "string" && rawVersionNo.trim() !== ""
        ? Number(rawVersionNo)
        : undefined;

  return {
    ...raw,
    versionNo: Number.isFinite(versionNo) ? versionNo : undefined,
    updateAt: reviveDateRangeFromUnknown(raw.updateAt),
  };
}

export function SketchListPage() {
  const navigate = useNavigate();
  const [excelError, setExcelError] = useState<string | undefined>();
  const showIconButton = useIconButton();
  const showCardView = useListCardView();

  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const clientSideQuery = APP_CONFIG.features.clientSideQuery;
  const capabilities = APP_CONFIG.query.capabilities;

  // When clientSideQuery: send nothing to backend, frontend handles everything.
  // When !clientSideQuery: send params to backend per capabilities.
  const queryOptions = clientSideQuery
    ? ({ pagination: false, filters: false, sorts: false } as const)
    : capabilities;

  const useTableActions = capabilities.filters || capabilities.sorts;

  const tableQuery = useTableQuerySearchParams<SketchFilters, SketchSortField>({
    initialFilters: {},
    initialSorts: [{ field: "updateAt", direction: "desc" }],
    deserializeFilters: deserializeSketchFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useSketchList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const sketches = response?.sketchList ?? [];
  const canCreateSketch = response?.perms.canCreateSketch ?? false;
  const canViewSketchDetail = response?.perms.canViewSketchDetail ?? false;
  const errorMessage = error ? mapSketchTableError(error) : undefined;
  const sketchesUi = useMemo(
    () => (sketches ?? []).map(mapSketchTableDomainToUi),
    [sketches],
  );

  const { displayData, displayTotal } = useSketchListDisplay(
    sketchesUi,
    tableQuery,
    clientSideQuery,
    capabilities,
    SKETCH_SORT_CONFIG,
  );

  const { exportSketches } = useSketchExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    if (!canViewSketchDetail) return;
    navigate(ROUTES.rd.sketchDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: SketchFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<SketchSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleSketchExportQuery() {
    const result = await exportSketches();

    if (result.error) {
      setExcelError(mapSketchExportError(result.error));
      return undefined;
    }

    if (!result.data || result.data.length === 0) {
      setExcelError(translateKey(CK.noExportData));
      return undefined;
    }

    return result.data;
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RD.sketch.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<SketchExportDomain>
                getData={handleSketchExportQuery}
                config={sketchExcelExportConfig}
                onError={(nextError) =>
                  setExcelError(
                    nextError ? mapSketchExportError(nextError) : undefined,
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
                to={ROUTES.rd.bulkCreateSketch.path}
                disabled={!canCreateSketch}
              />
              <AddDataButton
                to={ROUTES.rd.createSketch.path}
                disabled={!canCreateSketch}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <SketchTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <SketchTableSort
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
            <ExcelExportButton<SketchExportDomain>
              getData={handleSketchExportQuery}
              config={sketchExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExcelError(
                  nextError ? mapSketchExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <SketchTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <SketchTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.rd.createSketch.path}
              iconOnly
              disabled={!canCreateSketch}
            />
            <AddBulkDataButton
              to={ROUTES.rd.bulkCreateSketch.path}
              iconOnly
              disabled={!canCreateSketch}
            />
          </div>
        </div>
      )}

      {excelError && <Alert variant={ALERT_VARIANTS.error}>{excelError}</Alert>}

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!sketches || sketches.length === 0}
        emptyMessage={translateKey(RD.sketch.errors.emptyList)}
      >
        {showCardView ? (
          <SketchCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            disableViewDetail={!canViewSketchDetail}
          />
        ) : (
          <Card>
            <SketchTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              disableViewDetail={!canViewSketchDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
