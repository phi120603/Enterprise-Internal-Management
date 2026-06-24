import { useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import {
  CollectionCardList,
  CollectionTable,
  CollectionTableFilter,
  CollectionTableSort,
} from "@/components/domain/collection";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { useIconButton, useDetailSubListCardView } from "@/hooks/ui";
import { ROUTES } from "@/data/config/routing/routes";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type Sort } from "@/types";
import { applyClientQuery } from "@/utils";
import {
  collectionExcelExportConfig,
  COLLECTION_SORT_CONFIG,
  type CollectionExportDomain,
  type CollectionFilters,
  type CollectionSortField,
} from "@/entities/collection";
import { type DepartmentRole } from "@/entities/user";
import { type PlanCollectionUi } from "../../../../entities/plan";
import styles from "./PlanCollectionSection.module.css";
import { type DateRange } from "react-day-picker";

type PlanCollectionSectionProps = {
  planId: string;
  collections: PlanCollectionUi[];
  departmentRoles?: DepartmentRole[] | null;
  id?: string;
  canCreateDrawing?: boolean;
  canViewDrawingDetail?: boolean;
};

const RD = LOCALE_KEYS.rd;

function mapPlanCollectionToTableItem(collection: PlanCollectionUi) {
  return {
    ...collection,
    createBy: {
      userId: "",
      fullName: collection.createBy,
    },
    createByName: collection.createBy,
    createAt: "",
    plan: {
      planId: "",
      planName: "",
    },
  };
}

function mapPlanCollectionToExport(
  collection: ReturnType<typeof mapPlanCollectionToTableItem>,
): CollectionExportDomain {
  return {
    id: collection.id,
    name: collection.name,
  };
}

function createCollectionFilter(
  filters: CollectionFilters,
):
  | ((collection: ReturnType<typeof mapPlanCollectionToTableItem>) => boolean)
  | undefined {
  function parseVnDate(value: string): Date | undefined {
    const match = value.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);

    if (!match) {
      return undefined;
    }

    const [, day, month, year] = match;
    const parsed = new Date(Number(year), Number(month) - 1, Number(day));

    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }

  function matchesDateRange(value: string, range?: DateRange) {
    if (!range?.from && !range?.to) {
      return true;
    }

    const currentDate = parseVnDate(value);

    if (!currentDate) {
      return false;
    }

    if (range.from && currentDate < range.from) {
      return false;
    }

    if (range.to && currentDate > range.to) {
      return false;
    }

    return true;
  }

  const nameQuery = filters.name?.trim().toLowerCase();
  const codeQuery = filters.code?.trim().toLowerCase();
  const createByQuery = filters.createBy?.trim().toLowerCase();
  const updateAtRange = filters.updateAt;

  if (!nameQuery && !codeQuery && !createByQuery && !updateAtRange) {
    return undefined;
  }

  return (collection) => {
    const matchesName =
      !nameQuery || collection.name.toLowerCase().includes(nameQuery);
    const matchesCode =
      !codeQuery || collection.code.toLowerCase().includes(codeQuery);
    const matchesCreateBy =
      !createByQuery ||
      collection.createBy.fullName.toLowerCase().includes(createByQuery);
    const matchesUpdateAt = matchesDateRange(
      collection.updateAt,
      updateAtRange,
    );
    return matchesName && matchesCode && matchesCreateBy && matchesUpdateAt;
  };
}

export function PlanCollectionSection({
  planId,
  collections,
  departmentRoles,
  id,
  canCreateDrawing = false,
  canViewDrawingDetail = false,
}: PlanCollectionSectionProps) {
  void departmentRoles;
  const navigate = useNavigate();
  const [exportError, setExportError] = useState<string | undefined>();
  const showIconButton = useIconButton();
  const showCardView = useDetailSubListCardView();

  const tableQuery = useTableQuery<CollectionFilters, CollectionSortField>({
    initialFilters: {},
  });

  const collectionsTableData = useMemo(
    () => collections.map(mapPlanCollectionToTableItem),
    [collections],
  );

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(collectionsTableData, {
        enabled: true,
        capabilities: { pagination: true, filters: true, sorts: true },
        filterFn: createCollectionFilter(tableQuery.filters),
        sortConfig: COLLECTION_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      collectionsTableData,
      tableQuery.filters.name,
      tableQuery.filters.code,
      tableQuery.filters.createBy,
      tableQuery.filters.updateAt,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );
  function handleExportError(error: unknown | null) {
    setExportError(error ? String(error) : undefined);
  }

  const handleSortApply = useCallback(
    (next: Sort<CollectionSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery],
  );

  const handleFilterApply = useCallback(
    (next: CollectionFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery],
  );

  function handleGetExportData() {
    const { displayData: exportData } = applyClientQuery(collectionsTableData, {
      enabled: true,
      capabilities: { pagination: false, filters: true, sorts: true },
      filterFn: createCollectionFilter(tableQuery.filters),
      sortConfig: COLLECTION_SORT_CONFIG,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });

    return exportData.map(mapPlanCollectionToExport);
  }

  function handleViewDetail(id: string) {
    navigate(ROUTES.rd.collectionDetail.to(id), {
      state: { redirectTo: ROUTES.planning.planDetail.to(planId) },
    });
  }

  return (
    <Card
      title={translateKey(RD.collection.pages.list)}
      headingLevel={2}
      className={styles.card}
      id={id}
    >
      {!showIconButton && (
        <div className={styles.actionsRow}>
          <ExcelExportButton<CollectionExportDomain>
            getData={handleGetExportData}
            config={collectionExcelExportConfig}
            onError={handleExportError}
          />
          <div className={styles.rightActions}>
            <AddDataButton
              to={ROUTES.rd.createCollection.path}
              disabled={!canCreateDrawing}
              state={{
                from: "plan",
                planId,
                redirectTo: ROUTES.planning.planDetail.to(planId),
              }}
            />
            <div className={styles.filterSortRow}>
              <CollectionTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
              />
              <CollectionTableSort
                sorts={tableQuery.sorts}
                onApply={handleSortApply}
              />
            </div>
          </div>
        </div>
      )}

      {showIconButton && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsLeft}>
            <ExcelExportButton<CollectionExportDomain>
              getData={handleGetExportData}
              config={collectionExcelExportConfig}
              onError={handleExportError}
              iconOnly
            />
          </div>

          <div className={styles.xsActionsRight}>
            <CollectionTableFilter
              filters={tableQuery.filters}
              onApply={handleFilterApply}
              iconOnly
            />
            <CollectionTableSort
              sorts={tableQuery.sorts}
              onApply={handleSortApply}
              iconOnly
            />
            <AddDataButton
              to={ROUTES.rd.createCollection.path}
              disabled={!canCreateDrawing}
              iconOnly
              state={{
                from: "plan",
                planId,
                redirectTo: ROUTES.planning.planDetail.to(planId),
              }}
            />
          </div>
        </div>
      )}

      {exportError && (
        <Alert variant={ALERT_VARIANTS.error}>{String(exportError)}</Alert>
      )}

      {showCardView ? (
        <CollectionCardList
          data={displayData}
          loading={false}
          onViewDetail={handleViewDetail}
          disableViewDetail={!canViewDrawingDetail}
        />
      ) : (
        <CollectionTable
          data={displayData}
          total={displayTotal}
          page={tableQuery.page}
          pageSize={tableQuery.pageSize}
          onPageChange={tableQuery.setPagination}
          onViewDetail={handleViewDetail}
          disableViewDetail={!canViewDrawingDetail}
          getDetailHref={(id) => ({
            to: ROUTES.rd.collectionDetail.to(id),
            state: { redirectTo: ROUTES.planning.planDetail.to(planId) },
          })}
        />
      )}
    </Card>
  );
}
