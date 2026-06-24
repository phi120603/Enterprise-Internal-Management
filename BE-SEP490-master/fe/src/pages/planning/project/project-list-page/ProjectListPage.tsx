import { Card } from "@/components/ui/card";
import {
  ProjectTable,
  ProjectCardList,
  ProjectTableSort,
  ProjectTableFilter,
} from "@/features/planning/components/project";
import {
  useProjectList,
  useProjectExport,
  useProjectListDisplay,
} from "@/features/planning/hooks/project";
import {
  type ProjectFilters,
  type ProjectSortField,
  type ProjectExportDomain,
  PROJECT_SORT_CONFIG,
  projectExcelExportConfig,
} from "@/features/planning/entities/project";
import {
  mapProjectExportError,
  mapProjectTableError,
} from "@/features/planning/utils";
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
import styles from "./ProjectListPage.module.css";
import { useCallback, useState } from "react";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useIconButton, useListCardView } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint";

const CK = LOCALE_KEYS.common;
const PROJECT = LOCALE_KEYS.planning.project;

function deserializeProjectFilters(raw: ProjectFilters): ProjectFilters {
  return {
    ...raw,
    createdTime: reviveDateRangeFromUnknown(raw.createdTime, {
      rejectInvalidBounds: true,
    }),
    planCount:
      typeof raw.planCount === "number"
        ? raw.planCount
        : raw.planCount !== undefined
          ? Number(raw.planCount)
          : undefined,
  };
}

export function ProjectListPage() {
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
  const isBelowLg = useBreakpoint("lg");
  const isBelowMd = useBreakpoint("md");
  const isMdToLg = isBelowLg && !isBelowMd;
  const showIconButton = useIconButton() || isMdToLg;
  const showCardView = useListCardView();

  const tableQuery = useTableQuerySearchParams<
    ProjectFilters,
    ProjectSortField
  >({
    initialFilters: {},
    initialSorts: [{ field: "createdTime", direction: "desc" }],
    deserializeFilters: deserializeProjectFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useProjectList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const projects = response?.projectList ?? [];
  const canCreateProject = response?.perms.canCreateProject ?? false;
  const canViewProjectDetail = response?.perms.canViewProjectDetail ?? false;
  const errorMessage = error ? mapProjectTableError(error) : undefined;

  const { displayData, displayTotal } = useProjectListDisplay(
    projects,
    tableQuery,
    clientSideQuery,
    capabilities,
    PROJECT_SORT_CONFIG,
  );

  const { exportProjects } = useProjectExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.planning.projectDetail.to(id));
  };

  const handleSortApply = useCallback(
    (next: Sort<ProjectSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  const handleFilterApply = useCallback(
    (next: ProjectFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  async function handleProjectExportQuery() {
    const result = await exportProjects();

    if (result.error) {
      setExportError(mapProjectExportError(result.error));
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
            title={translateKey(PROJECT.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<ProjectExportDomain>
                getData={handleProjectExportQuery}
                config={projectExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapProjectExportError(nextError) : undefined,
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
                to={ROUTES.planning.createProject.path}
                disabled={!canCreateProject}
              />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <ProjectTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}

              {capabilities.sorts && (
                <ProjectTableSort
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
            <ExcelExportButton<ProjectExportDomain>
              getData={handleProjectExportQuery}
              config={projectExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapProjectExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <ProjectTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <ProjectTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton
              to={ROUTES.planning.createProject.path}
              iconOnly
              disabled={!canCreateProject}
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
        isEmpty={!projects || projects.length === 0}
        emptyMessage={translateKey(PROJECT.errors.emptyList)}
      >
        {showCardView ? (
          <ProjectCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            viewDetailDisabled={!canViewProjectDetail}
          />
        ) : (
          <Card>
            <ProjectTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              viewDetailDisabled={!canViewProjectDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
