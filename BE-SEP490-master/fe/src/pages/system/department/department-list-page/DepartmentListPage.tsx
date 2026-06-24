import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  DepartmentTable,
  DepartmentCardList,
  DepartmentTableFilter,
  DepartmentTableSort,
} from "@/features/system/components/department";
import {
  useDepartmentList,
  useDepartmentExport,
} from "@/features/system/hooks/department";
import {
  type DepartmentExportDomain,
  type DepartmentFilters,
  type DepartmentSortField,
  type DepartmentTableUi,
  DEPARTMENT_SORT_CONFIG,
  DEPARTMENT_STATUS_DOMAIN_TO_UI,
  departmentExcelExportConfig,
  mapDepartmentTableDomainToUi,
} from "@/entities/department";
import {
  mapDepartmentExportError,
  mapDepartmentTableError,
} from "@/features/system/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useEffect, useMemo, useState } from "react";
import { type Sort } from "@/types";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./DepartmentListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function DepartmentListPage() {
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

  const tableQuery = useTableQuerySearchParams<
    DepartmentFilters,
    DepartmentSortField
  >({
    initialFilters: {},
    initialSorts: [],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useDepartmentList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const departments = response?.departmentList ?? [];
  const canCreate = response?.perms.canCreate ?? false;
  const canViewOnlyOwn = response?.perms.canViewOnlyOwnDepartment ?? false;
  const ownDepartmentId = response?.perms.ownDepartmentId ?? null;

  const nullListError =
    !loading &&
    !error &&
    response !== null &&
    response.departmentList === null &&
    !canViewOnlyOwn;

  useEffect(() => {
    if (
      !loading &&
      !error &&
      response !== null &&
      response.departmentList === null &&
      canViewOnlyOwn &&
      ownDepartmentId
    ) {
      navigate(
        ROUTES.system.departmentDetail.path.replace(":id", ownDepartmentId),
        { state: { canViewOnlyOwn: true } },
      );
    }
  }, [loading, error, response, canViewOnlyOwn, ownDepartmentId, navigate]);

  const errorMessage = error ? mapDepartmentTableError(error) : undefined;
  const departmentsUi = useMemo(
    () => (departments ?? []).map(mapDepartmentTableDomainToUi),
    [departments],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (department: DepartmentTableUi) => department.name,
      tableQuery.filters.name,
    );
    const statusFilter = tableQuery.filters.status;

    if (!nameFilter && !statusFilter) {
      return undefined;
    }

    return (department: (typeof departmentsUi)[number]) => {
      return (
        (!nameFilter || nameFilter(department)) &&
        (!statusFilter ||
          department.status === DEPARTMENT_STATUS_DOMAIN_TO_UI[statusFilter])
      );
    };
  }, [tableQuery.filters.name, tableQuery.filters.status, departmentsUi]);

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(departmentsUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig: DEPARTMENT_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      departmentsUi,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { exportDepartments } = useDepartmentExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(
      ROUTES.system.departmentDetail.to(id),
      canViewOnlyOwn ? { state: { canViewOnlyOwn: true } } : undefined,
    );
  };

  const handleFilterApply = useCallback(
    (next: DepartmentFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<DepartmentSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleDepartmentExportQuery() {
    const result = await exportDepartments();

    if (result.error) {
      setExportError(mapDepartmentExportError(result.error));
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
            title={translateKey(SYSTEM.department.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<DepartmentExportDomain>
                getData={handleDepartmentExportQuery}
                config={departmentExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapDepartmentExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          <div className={styles.mainActions}>
            <AddDataButton
              to={ROUTES.system.createDepartment.path}
              disabled={!canCreate}
            />
          </div>

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <DepartmentTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <DepartmentTableSort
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
            <ExcelExportButton<DepartmentExportDomain>
              getData={handleDepartmentExportQuery}
              config={departmentExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapDepartmentExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <DepartmentTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <DepartmentTableSort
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
        error={!!error || nullListError}
        errorMessage={
          errorMessage ??
          (nullListError
            ? translateKey(SYSTEM.department.errors.loadListFailed)
            : undefined)
        }
        isEmpty={!departments || departments.length === 0}
        emptyMessage={translateKey(SYSTEM.department.errors.emptyList)}
      >
        {showCardView ? (
          <DepartmentCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <DepartmentTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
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
