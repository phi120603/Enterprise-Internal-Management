import { type ReactNode, useCallback, useMemo, useState } from "react";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { applyClientQuery, makeStringFilterFn, getPagination } from "@/utils";
import {
  TASK_SORT_CONFIG,
  type TaskExportDomain,
  type TaskFilters,
  type TaskSortField,
  type TaskUi,
  taskExcelExportConfig,
} from "../../../entities/task";
import { type Sort } from "@/types";
import { TaskCardList } from "./task-card-list";
import { TaskSectionFilter } from "./TaskSectionFilter";
import { TaskSectionSort } from "./TaskSectionSort";
import { ExcelExportButton } from "@/components/composite/excel";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
} from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { useIconButton } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { APP_CONFIG } from "@/data/config/app.config";
import { type PlanUiType } from "@/features/planning/entities/plan";
import { TaskCreateModal } from "./task-create-modal";
import { usePlanningAssignees } from "../../../hooks/task/usePlanningAssignees";
import styles from "./TaskCardListSection.module.css";
import { type DateRange } from "react-day-picker";

const CK = LOCALE_KEYS.common;
const TASK = LOCALE_KEYS.planning.task;

const CAPABILITIES = { filters: true, sorts: true, pagination: true } as const;

type TaskCardListSectionProps = {
  phaseId: string;
  phaseName?: string;
  phaseStartDate?: string;
  phaseDueDate?: string;
  title: string;
  tasks: TaskUi[];
  planType: PlanUiType;
  canManage?: boolean;
  canViewTaskDetail?: boolean;
  canUpdateTask?: boolean;
  canUpdateProductivity?: boolean;
  extraActionButton?: ReactNode;
  onTaskCreated?: (taskId: string) => void;
  onTaskUpdated?: (taskId: string) => void;
};

function mapTaskUiToExport(task: TaskUi): TaskExportDomain {
  return {
    id: task.id,
    name: task.name,
    type: task.type,
    status: task.status,
    startDate: task.startDate,
    dueDate: task.dueDate,
    plannedValue: Number(task.plannedValue.replace(/[^\d.-]/g, "")) || 0,
    plannedQuantity: Number(task.plannedQuantity.replace(/[^\d.-]/g, "")) || 0,
    progress: Number(task.progress.replace(/[^\d.-]/g, "")) || 0,
    executions: Number(task.executionCount.replace(/[^\d.-]/g, "")) || 0,
  };
}

function parseDateValue(value: string): Date | undefined {
  const raw = value.trim();
  if (!raw) return undefined;

  // Expected format in UI: dd/mm/yyyy or dd/mm/yyyy HH:mm
  const [datePart, timePart] = raw.split(" ");
  const [dayStr, monthStr, yearStr] = datePart.split("/");
  const day = Number(dayStr);
  const month = Number(monthStr);
  const year = Number(yearStr);

  if (
    Number.isFinite(day) &&
    Number.isFinite(month) &&
    Number.isFinite(year) &&
    day > 0 &&
    month > 0 &&
    month <= 12
  ) {
    const [hourStr = "0", minuteStr = "0"] = (timePart ?? "").split(":");
    const hour = Number(hourStr) || 0;
    const minute = Number(minuteStr) || 0;

    return new Date(year, month - 1, day, hour, minute, 0, 0);
  }

  const fallback = new Date(raw);
  return Number.isNaN(fallback.getTime()) ? undefined : fallback;
}

function isWithinDateRange(value: string, range?: DateRange): boolean {
  if (!range?.from && !range?.to) return true;

  const date = parseDateValue(value);
  if (!date) return false;

  const from = range.from
    ? new Date(
        range.from.getFullYear(),
        range.from.getMonth(),
        range.from.getDate(),
        0,
        0,
        0,
        0,
      )
    : undefined;
  const to = range.to
    ? new Date(
        range.to.getFullYear(),
        range.to.getMonth(),
        range.to.getDate(),
        23,
        59,
        59,
        999,
      )
    : undefined;

  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}

function createTaskFilterFn(filters: TaskFilters) {
  const nameFilter = makeStringFilterFn(
    (task: TaskUi) => task.name,
    filters.name,
  );

  const hasAssigneeFilter = (filters.assigneeIds?.length ?? 0) > 0;

  if (
    !nameFilter &&
    !filters.type &&
    !filters.status &&
    !filters.createdTime &&
    !filters.startDate &&
    !filters.dueDate &&
    filters.executionCount == null &&
    !hasAssigneeFilter
  ) {
    return undefined;
  }

  return (task: TaskUi) => {
    if (nameFilter && !nameFilter(task)) return false;
    if (filters.type && task.type !== filters.type) return false;
    if (filters.status && task.status !== filters.status) return false;
    if (!isWithinDateRange(task.createdTime, filters.createdTime)) return false;
    if (!isWithinDateRange(task.startDate, filters.startDate)) return false;
    if (!isWithinDateRange(task.dueDate, filters.dueDate)) return false;

    if (filters.executionCount != null) {
      const executionCount = Number(task.executionCount);
      if (
        !Number.isFinite(executionCount) ||
        executionCount !== filters.executionCount
      ) {
        return false;
      }
    }

    if (hasAssigneeFilter) {
      const assigneeIds = filters.assigneeIds ?? [];
      const containsAllSelected = assigneeIds.every((id) =>
        task.assigneeIds.includes(id),
      );

      if (!containsAllSelected) return false;
    }

    return true;
  };
}

export function TaskCardListSection({
  phaseId,
  phaseName,
  phaseStartDate,
  phaseDueDate,
  title,
  tasks,
  planType,
  canManage = true,
  canViewTaskDetail = true,
  canUpdateTask = true,
  canUpdateProductivity = true,
  extraActionButton,
  onTaskCreated,
  onTaskUpdated,
}: TaskCardListSectionProps) {
  const [, setExportError] = useState<string | undefined>();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const isBelowLg = useBreakpoint("lg");
  const isBelowMd = useBreakpoint("md");
  const isMdToLg = isBelowLg && !isBelowMd;
  const showIconButton = useIconButton() || isMdToLg;

  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const assigneeOptions = usePlanningAssignees();

  const tableQuery = useTableQuery<TaskFilters, TaskSortField>({
    initialFilters: {},
    initialSorts: [{ field: "createdTime", direction: "asc" }],
  });

  const filterFn = useMemo(
    () => createTaskFilterFn(tableQuery.filters),
    [tableQuery.filters],
  );

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(tasks, {
        enabled: true,
        capabilities: CAPABILITIES,
        filterFn,
        sortConfig: TASK_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [tasks, filterFn, tableQuery.sorts, tableQuery.page, tableQuery.pageSize],
  );

  const handleFilterApply = useCallback(
    (next: TaskFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<TaskSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  function handleGetExportData() {
    const { displayData: filteredData } = applyClientQuery(tasks, {
      enabled: true,
      capabilities: { filters: true, sorts: true, pagination: false },
      filterFn,
      sortConfig: TASK_SORT_CONFIG,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });

    if (filteredData.length === 0) return undefined;
    return filteredData.map(mapTaskUiToExport);
  }

  const { totalPages } = getPagination(
    tableQuery.page,
    tableQuery.pageSize,
    displayTotal,
  );

  const exportButton = (
    <ExcelExportButton<TaskExportDomain>
      getData={handleGetExportData}
      config={taskExcelExportConfig}
      iconOnly={showIconButton}
      onError={(err) =>
        setExportError(err ? translateKey(TASK.errors.exportFailed) : undefined)
      }
    />
  );

  const filterButton = (
    <TaskSectionFilter
      filters={tableQuery.filters}
      onApply={handleFilterApply}
      assigneeOptions={assigneeOptions}
      autoApply={useAutoApplyFilters}
      iconOnly={showIconButton}
    />
  );

  const sortButton = (
    <TaskSectionSort
      sorts={tableQuery.sorts}
      onApply={handleSortApply}
      autoApply={useAutoApplySorts}
      iconOnly={showIconButton}
    />
  );

  const addButton = (
    <Button
      variant={BUTTON_VARIANTS.primaryGradient}
      radius={BUTTON_RADIUS.full}
      icon={showIconButton}
      title={showIconButton ? translateKey(TASK.pages.create) : undefined}
      onClick={() => setIsCreateOpen(true)}
      disabled={!canManage}
    >
      <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
      {!showIconButton && translateKey(TASK.pages.create)}
    </Button>
  );

  return (
    <>
      <div>
        <div className={styles.sectionHeader}>
          <Heading level={3}>{title}</Heading>
        </div>

        {!showIconButton && (
          <div className={styles.header}>
            <div className={styles.exportActions}>{exportButton}</div>
            <div className={styles.controlActions}>
              {extraActionButton && (
                <div className={styles.createAction}>{extraActionButton}</div>
              )}
              <div className={styles.createAction}>{addButton}</div>
              <div className={styles.tableActions}>
                {filterButton}
                {sortButton}
              </div>
            </div>
          </div>
        )}

        {showIconButton && (
          <div className={styles.xsActionRow}>
            <div className={styles.xsActionsLeft}>{exportButton}</div>
            <div className={styles.xsActionsRight}>
              {extraActionButton}
              {addButton}
              {filterButton}
              {sortButton}
            </div>
          </div>
        )}

        <div className={styles.listWrapper}>
          {displayData.length === 0 ? (
            <Text>{translateKey(CK.noData)}</Text>
          ) : (
            <TaskCardList
              data={displayData}
              phaseId={phaseId}
              phaseName={phaseName}
              phaseStartDate={phaseStartDate}
              phaseDueDate={phaseDueDate}
              canViewTaskDetail={canViewTaskDetail}
              canUpdateTask={canUpdateTask}
              canUpdateProductivity={canUpdateProductivity}
              onTaskUpdated={onTaskUpdated}
            />
          )}
        </div>

        {displayTotal > 0 && (
          <div className={styles.paginationSection}>
            <PaginationInfo
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              totalItems={displayTotal}
            />
            <Pagination
              page={tableQuery.page}
              totalPages={totalPages}
              onPageChange={tableQuery.setPagination}
              className={styles.pagination}
            />
          </div>
        )}
      </div>

      <TaskCreateModal
        phaseId={phaseId}
        phaseName={phaseName}
        phaseStartDate={phaseStartDate}
        phaseDueDate={phaseDueDate}
        planType={planType}
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSuccess={onTaskCreated}
      />
    </>
  );
}
