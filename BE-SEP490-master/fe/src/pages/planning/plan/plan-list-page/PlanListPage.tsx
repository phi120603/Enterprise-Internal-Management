import { Card } from "@/components/ui/card";
import {
  PlanTable,
  PlanCardList,
  PlanTableSort,
  PlanTableFilter,
} from "@/features/planning/components/plan";
import { usePlanList } from "@/hooks/domain";
import {
  type PlanFilters,
  type PlanSortField,
  type PlanExportDomain,
  PLAN_SORT_CONFIG,
  planExcelExportConfig,
} from "@/features/planning/entities/plan";
import {
  mapPlanExportError,
  mapPlanTableError,
} from "@/features/planning/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { type Sort } from "@/types";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import styles from "./PlanListPage.module.css";
import { useCallback, useState } from "react";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  usePlanExport,
  usePlanListDisplay,
} from "@/features/planning/hooks/plan";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";

const CK = LOCALE_KEYS.common;
const PLAN = LOCALE_KEYS.planning.plan;

export function PlanListPage() {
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

  const tableQuery = useTableQuerySearchParams<PlanFilters, PlanSortField>({
    initialFilters: {},
    initialSorts: [{ field: "createdTime", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = usePlanList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const plans = response?.planList ?? [];
  const errorMessage = error ? mapPlanTableError(error) : undefined;

  const { displayData } = usePlanListDisplay(
    plans,
    tableQuery,
    clientSideQuery,
    capabilities,
    PLAN_SORT_CONFIG,
  );

  const { exportPlans } = usePlanExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.planning.planDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<PlanSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: PlanFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  async function handlePlanExportQuery() {
    const result = await exportPlans();

    if (result.error) {
      setExportError(mapPlanExportError(result.error));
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
            title={translateKey(PLAN.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<PlanExportDomain>
                getData={handlePlanExportQuery}
                config={planExcelExportConfig}
                onError={(error) =>
                  setExportError(error ? mapPlanExportError(error) : undefined)
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton to={ROUTES.planning.createPlan.path} />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <PlanTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <PlanTableSort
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
            <ExcelExportButton<PlanExportDomain>
              getData={handlePlanExportQuery}
              config={planExcelExportConfig}
              iconOnly
              onError={(error) =>
                setExportError(error ? mapPlanExportError(error) : undefined)
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.sorts && (
              <PlanTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            {useTableActions && capabilities.filters && (
              <PlanTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            <AddDataButton to={ROUTES.planning.createPlan.path} iconOnly />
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
        isEmpty={!plans || plans.length === 0}
        emptyMessage={translateKey(PLAN.errors.emptyList)}
      >
        {showCardView ? (
          <PlanCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <PlanTable
              data={displayData}
              loading={fetching}
              onViewDetail={handleViewDetail}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
