import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDepartmentDetail } from "@/features/system/hooks/department";
import { DepartmentDetail } from "@/features/system/components/department";
import {
  UserCardList,
  UserTable,
  UserTableFilter,
  UserTableSort,
} from "@/features/system/components/user";
import { Card } from "@/components/ui/card";
import { ExcelExportButton } from "@/components/composite/excel";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton, useListCardView } from "@/hooks/ui";
import styles from "./DepartmentDetailPage.module.css";
import { mapDepartmentDetailError } from "@/features/system/utils";
import {
  extractDepartmentFilterOptions,
  extractRoleFilterOptions,
} from "@/features/system/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapDepartmentDetailDomainToUi } from "@/entities/department";
import {
  USER_SORT_CONFIG,
  type UserFilters,
  type UserSortField,
} from "@/entities/user";
import { translateKey, createExcelConfig, createExcelSchema } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { APP_CONFIG } from "@/data/config/app.config";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";

type DepartmentUserExport = {
  name: string;
  department: string;
  role: string;
  status: string;
};

const departmentUserExportSchema = createExcelSchema<DepartmentUserExport>()({
  name: { header: "Họ và tên", required: true, width: 28 },
  department: { header: "Phòng ban", required: true, width: 24 },
  role: { header: "Chức vụ", required: true, width: 20 },
  status: { header: "Trạng thái", required: true, width: 18 },
});

const departmentUserExcelExportConfig = createExcelConfig<DepartmentUserExport>(
  departmentUserExportSchema,
  "Excel nhân sự phòng ban",
);

const SYSTEM = LOCALE_KEYS.system;

export function DepartmentDetailPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const showCardView = useListCardView();

  const userDetailNavigationState = {
    backHref: location.pathname,
    backText: MESSAGES.navigation.backToDetail.department,
  };

  function resolveUserDetailPath(userId: string): string {
    const fromDepartmentDetail = location.pathname.match(
      /^(.*)\/department\/[^/]+$/,
    );

    if (fromDepartmentDetail) {
      return `${fromDepartmentDetail[1]}/employee/${userId}`;
    }

    return ROUTES.system.employeeDetail.to(userId);
  }

  const { response, loading, error } = useDepartmentDetail({ id: id ?? "" });
  const errorMessage = error ? mapDepartmentDetailError(error) : undefined;
  const department = response?.department ?? null;
  const canUpdate = response?.perms.canUpdate ?? false;

  const createAccountNavigationState = {
    backHref: location.pathname,
    backText: MESSAGES.navigation.backToDetail.department,
    departmentCode: department?.code,
  };
  const departmentUi = useMemo(
    () => (department ? mapDepartmentDetailDomainToUi(department) : undefined),
    [department],
  );
  const showIconButton = useIconButton();
  const canViewOnlyOwn =
    (location.state as { canViewOnlyOwn?: boolean } | null)?.canViewOnlyOwn ??
    false;
  const backHref = canViewOnlyOwn
    ? ROUTES.home.path
    : ROUTES.system.departments.path;
  const backText = canViewOnlyOwn
    ? MESSAGES.navigation.backToList.home
    : MESSAGES.navigation.backToList.department;
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;

  const tableQuery = useTableQuery<UserFilters, UserSortField>({
    initialFilters: {},
    initialSorts: [],
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
  });

  const workingUsersUi = departmentUi?.workingUsers ?? [];

  const departmentFilterOptions = useMemo(
    () => extractDepartmentFilterOptions(workingUsersUi),
    [workingUsersUi],
  );

  const roleFilterOptions = useMemo(
    () => extractRoleFilterOptions(workingUsersUi),
    [workingUsersUi],
  );

  const { displayData: pagedUsers, displayTotal: totalUsers } = useMemo(
    () =>
      applyClientQuery(workingUsersUi, {
        enabled: true,
        capabilities: { filters: true, sorts: true, pagination: true },
        filterFn: makeStringFilterFn((u) => u.name, tableQuery.filters.name),
        sortConfig: USER_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      workingUsersUi,
      tableQuery.filters,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const { displayData: exportUsers } = useMemo(
    () =>
      applyClientQuery(workingUsersUi, {
        enabled: true,
        capabilities: { filters: true, sorts: true, pagination: false },
        filterFn: makeStringFilterFn((u) => u.name, tableQuery.filters.name),
        sortConfig: USER_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      workingUsersUi,
      tableQuery.filters,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

  const totalPages = Math.max(1, Math.ceil(totalUsers / tableQuery.pageSize));

  function getDepartmentUsersExportData(): DepartmentUserExport[] {
    return exportUsers.map((user) => {
      const primaryRole = user.departmentRoles[0];

      return {
        name: user.name,
        department: primaryRole?.departmentName ?? "-",
        role: primaryRole?.roleName ?? "-",
        status: user.status,
      };
    });
  }

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.system.departments.path}
        backText={MESSAGES.navigation.backToList.department}
        message={translateKey(SYSTEM.department.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(SYSTEM.department.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.system.updateDepartment.path.replace(":id", id)}
                disabled={!canUpdate}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.system.updateDepartment.path.replace(":id", id)}
                  iconOnly
                  disabled={!canUpdate}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!department}
        emptyMessage={translateKey(SYSTEM.department.errors.notFound)}
      >
        <DepartmentDetail departmentUi={departmentUi!} />

        <div className={styles.usersSection}>
          <Card title={translateKey(SYSTEM.department.sections.users)}>
            <div className={styles.usersActions}>
              <ExcelExportButton<DepartmentUserExport>
                getData={getDepartmentUsersExportData}
                config={departmentUserExcelExportConfig}
                iconOnly={showIconButton}
              />

              <div className={styles.usersActionsRight}>
                {!showIconButton && (
                  <div className={styles.mainActions}>
                    <AddDataButton
                      to={ROUTES.system.createEmployee.path}
                      state={createAccountNavigationState}
                      disabled={false}
                    />
                  </div>
                )}

                <div className={styles.tableActions}>
                  <UserTableFilter
                    filters={tableQuery.filters}
                    onApply={tableQuery.updateFilters}
                    autoApply={useAutoApplyFilters}
                    iconOnly={showIconButton}
                    departmentOptions={departmentFilterOptions}
                    roleOptions={roleFilterOptions}
                  />

                  <UserTableSort
                    sorts={tableQuery.sorts}
                    onApply={tableQuery.updateSorts}
                    autoApply={useAutoApplySorts}
                    iconOnly={showIconButton}
                  />

                  {showIconButton && (
                    <AddDataButton
                      to={ROUTES.system.createEmployee.path}
                      state={createAccountNavigationState}
                      iconOnly
                      disabled={false}
                    />
                  )}
                </div>
              </div>
            </div>

            {showCardView ? (
              <UserCardList
                data={pagedUsers}
                loading={false}
                onViewDetail={(userId) =>
                  navigate(resolveUserDetailPath(userId), {
                    state: userDetailNavigationState,
                  })
                }
              />
            ) : (
              <UserTable
                data={pagedUsers}
                total={totalUsers}
                page={tableQuery.page}
                pageSize={tableQuery.pageSize}
                onPageChange={(page) => tableQuery.setPagination(page)}
                loading={false}
                usePagination={false}
                detailTo={resolveUserDetailPath}
                detailState={userDetailNavigationState}
                onViewDetail={(userId) =>
                  navigate(resolveUserDetailPath(userId), {
                    state: userDetailNavigationState,
                  })
                }
              />
            )}

            {totalUsers > 0 && (
              <div className={styles.paginationRow}>
                <PaginationInfo
                  page={tableQuery.page}
                  pageSize={tableQuery.pageSize}
                  totalItems={totalUsers}
                />
                <Pagination
                  page={tableQuery.page}
                  totalPages={totalPages}
                  onPageChange={(page) => tableQuery.setPagination(page)}
                />
              </div>
            )}
          </Card>
        </div>
      </DataState>
    </section>
  );
}
