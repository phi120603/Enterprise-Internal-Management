import { Card } from "@/components/ui/card";
import { AddDataButton } from "@/components/composite/buttons/add-data-button";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { ExcelExportButton } from "@/components/composite/excel";
import { PageTitle } from "@/components/composite/page-title";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  UserTable,
  UserCardList,
  UserTableFilter,
  UserTableSort,
} from "@/features/system/components/user";
import { useUserList, useUserExport } from "@/features/system/hooks/user";
import {
  type UserExportDomain,
  type UserFilters,
  type UserSortField,
  mapUserTableDomainToUi,
  userExcelExportConfig,
} from "@/entities/user";
import {
  mapUserExportError,
  mapUserTableError,
  extractDepartmentFilterOptions,
  extractRoleFilterOptions,
} from "@/features/system/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useMemo, useState } from "react";
import { type Sort } from "@/types";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import {
  USER_STATUS_DOMAIN_TO_UI,
  USER_SORT_CONFIG,
  type UserTableUi,
} from "@/entities/user";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./UserListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

export function UserListPage() {
  const navigate = useNavigate();
  const [exportError, setExportError] = useState<string | undefined>();
  const pageTitle = translateKey(SYSTEM.user.pages.list);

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

  const tableQuery = useTableQuerySearchParams<UserFilters, UserSortField>({
    initialFilters: {},
    initialSorts: [],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { users, loading, fetching, error } = useUserList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const errorMessage = error ? mapUserTableError(error) : undefined;
  const usersUi = useMemo(
    () => (users ?? []).map(mapUserTableDomainToUi),
    [users],
  );

  const departmentFilterOptions = useMemo(
    () => extractDepartmentFilterOptions(usersUi),
    [usersUi],
  );

  const roleFilterOptions = useMemo(
    () => extractRoleFilterOptions(usersUi),
    [usersUi],
  );

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (u: UserTableUi) => u.name,
      tableQuery.filters.name,
    );
    const departmentFilter = tableQuery.filters.department;
    const roleFilter = tableQuery.filters.role;
    const statusFilter = tableQuery.filters.status;

    if (!nameFilter && !departmentFilter && !roleFilter && !statusFilter) {
      return undefined;
    }

    return (u: UserTableUi) =>
      (!nameFilter || nameFilter(u)) &&
      (!departmentFilter ||
        u.departmentRoles.some(
          (dr) => dr.departmentName === departmentFilter,
        )) &&
      (!roleFilter ||
        u.departmentRoles.some((dr) => dr.roleName === roleFilter)) &&
      (!statusFilter || u.status === USER_STATUS_DOMAIN_TO_UI[statusFilter]);
  }, [
    tableQuery.filters.name,
    tableQuery.filters.department,
    tableQuery.filters.role,
    tableQuery.filters.status,
  ]);

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(usersUi, {
        enabled: clientSideQuery,
        capabilities,
        filterFn,
        sortConfig: USER_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      clientSideQuery,
      capabilities,
      usersUi,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { exportUsers } = useUserExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.system.employeeDetail.to(id));
  };

  const handleFilterApply = useCallback(
    (next: UserFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;

      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<UserSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  async function handleUserExportQuery() {
    const result = await exportUsers();

    if (result.error) {
      setExportError(mapUserExportError(result.error));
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
            title={pageTitle}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<UserExportDomain>
                getData={handleUserExportQuery}
                config={userExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapUserExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <AddDataButton to={ROUTES.system.createEmployee.path} />
            </div>
          )}

          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <UserTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                  departmentOptions={departmentFilterOptions}
                  roleOptions={roleFilterOptions}
                />
              )}
              {capabilities.sorts && (
                <UserTableSort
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
            <ExcelExportButton<UserExportDomain>
              getData={handleUserExportQuery}
              config={userExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapUserExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <UserTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
                departmentOptions={departmentFilterOptions}
                roleOptions={roleFilterOptions}
              />
            )}
            {useTableActions && capabilities.sorts && (
              <UserTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
                autoApply={useAutoApplySorts}
                iconOnly
              />
            )}
            <AddDataButton to={ROUTES.system.createEmployee.path} iconOnly />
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
        isEmpty={!usersUi || usersUi.length === 0}
        emptyMessage={translateKey(SYSTEM.user.errors.emptyList)}
      >
        {showCardView ? (
          <UserCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
          />
        ) : (
          <Card>
            <UserTable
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
