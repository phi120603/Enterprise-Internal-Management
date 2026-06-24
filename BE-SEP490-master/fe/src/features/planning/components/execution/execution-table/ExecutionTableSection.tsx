import { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Card } from "@/components/ui/card";
import { ExcelExportButton } from "@/components/composite/excel";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import {
  useExecutionCardView,
  useExecutionSectionIconButton,
} from "@/hooks/ui";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { Heading } from "@/components/typography/heading";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { type Sort } from "@/types";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import { getPagination } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  type ExecutionExportDomain,
  type ExecutionFilters,
  type ExecutionSortField,
  type ExecutionUi,
  executionExcelExportConfig,
  EXECUTION_SORT_CONFIG,
  mapExecutionUiToExportDomain,
} from "../../../entities/execution";
import { ExecutionModal } from "../execution-modal";
import { ExecutionCardList } from "../execution-card-list/ExecutionCardList";
import { ExecutionTable } from "./ExecutionTable";
import { ExecutionTableFilter } from "./ExecutionTableFilter";
import { ExecutionTableSort } from "./ExecutionTableSort";
import styles from "./ExecutionTableSection.module.css";
import { APP_CONFIG } from "@/data/config/app.config";
import { type DateRange } from "react-day-picker";

const EXECUTION = LOCALE_KEYS.planning.execution;

const CAPABILITIES = { filters: true, sorts: true, pagination: true } as const;

function parseDateValue(value: string): Date | undefined {
  const raw = value.trim();
  if (!raw) return undefined;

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

type ExecutionTableSectionProps = {
  phaseId: string;
  taskId: string;
  taskName?: string;
  taskStartDate?: string;
  taskDueDate?: string;
  taskProgressValue?: number;
  title: string;
  executions: ExecutionUi[];
  useCard?: boolean;
  disableCreateExecution?: boolean;
};

export function ExecutionTableSection({
  phaseId,
  taskId,
  taskName,
  taskStartDate,
  taskDueDate,
  taskProgressValue,
  title,
  executions,
  useCard = true,
  disableCreateExecution = false,
}: ExecutionTableSectionProps) {
  const [, setExportError] = useState<string | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showIconButton = useExecutionSectionIconButton();
  const showCardView = useExecutionCardView();
  const shouldUseCard = useCard && !showCardView;

  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;

  const tableQuery = useTableQuery<ExecutionFilters, ExecutionSortField>({
    initialFilters: {},
    initialSorts: [{ field: "createdTime", direction: "desc" }],
    useDebounceFilters: useAutoApplyFilters,
  });

  const filterFn = useMemo(() => {
    const nameFilter = makeStringFilterFn(
      (e: ExecutionUi) => e.name,
      tableQuery.filters.name,
    );
    const assigneeFilter = makeStringFilterFn(
      (e: ExecutionUi) => e.assignee,
      tableQuery.filters.assignee,
    );

    const hasCreatedTime = !!tableQuery.filters.createdTime;
    const hasStartDate = !!tableQuery.filters.startDate;
    const hasDueDate = !!tableQuery.filters.dueDate;
    const hasCompletionFilter =
      typeof tableQuery.filters.isCompleted === "boolean";

    if (
      !nameFilter &&
      !assigneeFilter &&
      !hasCreatedTime &&
      !hasStartDate &&
      !hasDueDate &&
      !hasCompletionFilter
    ) {
      return undefined;
    }

    return (execution: ExecutionUi) => {
      const isComplete = (execution.progressValue ?? 0) >= 100;

      return (
        (!nameFilter || nameFilter(execution)) &&
        (!assigneeFilter || assigneeFilter(execution)) &&
        (!hasCreatedTime ||
          isWithinDateRange(
            execution.createdTime,
            tableQuery.filters.createdTime,
          )) &&
        (!hasStartDate ||
          isWithinDateRange(
            execution.startDate,
            tableQuery.filters.startDate,
          )) &&
        (!hasDueDate ||
          isWithinDateRange(execution.dueDate, tableQuery.filters.dueDate)) &&
        (!hasCompletionFilter || isComplete === tableQuery.filters.isCompleted)
      );
    };
  }, [
    tableQuery.filters.name,
    tableQuery.filters.assignee,
    tableQuery.filters.createdTime,
    tableQuery.filters.startDate,
    tableQuery.filters.dueDate,
    tableQuery.filters.isCompleted,
  ]);

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(executions, {
        enabled: true,
        capabilities: CAPABILITIES,
        filterFn,
        sortConfig: EXECUTION_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      executions,
      filterFn,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
  const { totalPages } = getPagination(
    tableQuery.page,
    tableQuery.pageSize,
    displayTotal,
  );

  const handleFilterApply = useCallback(
    (next: ExecutionFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<ExecutionSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  function handleGetExportData() {
    const { displayData: filteredData } = applyClientQuery(executions, {
      enabled: true,
      capabilities: CAPABILITIES,
      filterFn,
      sortConfig: EXECUTION_SORT_CONFIG,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });

    if (filteredData.length === 0) return undefined;
    return filteredData.map(mapExecutionUiToExportDomain);
  }

  const exportButton = (
    <ExcelExportButton<ExecutionExportDomain>
      getData={handleGetExportData}
      config={executionExcelExportConfig}
      iconOnly={showIconButton}
      onError={(err) =>
        setExportError(
          err ? translateKey(EXECUTION.errors.exportFailed) : undefined,
        )
      }
    />
  );

  const filterButton = (
    <ExecutionTableFilter
      filters={tableQuery.filters}
      onApply={handleFilterApply}
      autoApply={useAutoApplyFilters}
      iconOnly={showIconButton}
    />
  );

  const sortButton = (
    <ExecutionTableSort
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
      title={showIconButton ? translateKey(EXECUTION.pages.create) : undefined}
      disabled={disableCreateExecution}
      onClick={() => {
        setIsModalOpen(true);
      }}
    >
      <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
      {!showIconButton && translateKey(EXECUTION.pages.create)}
    </Button>
  );

  const content = (
    <>
      {!showIconButton && (
        <div className={styles.header}>
          <div className={styles.secondaryActions}>{exportButton}</div>
          <div className={styles.controlActions}>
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
            {addButton}
            {filterButton}
            {sortButton}
          </div>
        </div>
      )}

      <div
        className={clsx(
          styles.tableWrapper,
          showCardView && styles.cardListWrapper,
        )}
      >
        {showCardView ? (
          <ExecutionCardList data={displayData} />
        ) : (
          <ExecutionTable
            data={displayData}
            page={tableQuery.page}
            pageSize={tableQuery.pageSize}
          />
        )}
      </div>

      {displayTotal > 0 && (
        <div className={styles.paginationRow}>
          <PaginationInfo
            page={tableQuery.page}
            pageSize={tableQuery.pageSize}
            totalItems={displayTotal}
          />
          <Pagination
            page={tableQuery.page}
            totalPages={totalPages}
            onPageChange={tableQuery.setPagination}
          />
        </div>
      )}

      <ExecutionModal
        phaseId={phaseId}
        taskId={taskId}
        taskName={taskName}
        minStartDate={taskStartDate}
        maxDueDate={taskDueDate}
        minProgress={taskProgressValue}
        execution={null}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );

  if (!shouldUseCard) {
    return (
      <div className={styles.sectionPlain}>
        <Heading level={2}>{title}</Heading>
        {content}
      </div>
    );
  }

  return (
    <Card title={title} className={styles.sectionCard}>
      {content}
    </Card>
  );
}
