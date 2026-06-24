import { Card } from "@/components/ui/card";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ExcelExportButton } from "@/components/composite/excel";
import { ROUTES } from "@/data/config/routing/routes";
import { BREAKPOINT_TRIGGERS } from "@/data/constants/ui/layout";
import { MESSAGES } from "@/data/constants/messages";
import {
  ItemTable,
  ItemTableFilter,
  ItemTableSort,
  ItemCardList,
} from "@/features/inventory/components/item";
import {
  useItemList,
  useItemExport,
  useItemListDisplay,
} from "@/features/inventory/hooks/item";
import {
  ITEM_CATEGORY,
  ITEM_STATUS,
  type ItemFilters,
  type ItemSortField,
  type ItemExportDomain,
  ITEM_SORT_CONFIG,
  itemExcelExportConfig,
} from "@/entities/item";
import {
  mapItemTableError,
  mapItemExportError,
} from "@/features/inventory/utils";
import { useTableQuerySearchParams } from "@/hooks/query/useTableQuerySearchParams";
import { useNavigate } from "react-router-dom";
import { useCallback, useState } from "react";
import { type Sort } from "@/types";
import { reviveDateRangeFromUnknown } from "@/utils";
import { useBreakpoint, useIconButton } from "@/hooks/ui";
import styles from "./ItemListPage.module.css";
import { DataState } from "@/components/states/DataState";
import { APP_CONFIG } from "@/data/config/app.config";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

function parseOptionalNumber(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }

  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseNumberRange(
  value: unknown,
):
  | import("@/components/composite/filter/number-range-filter").NumberRangeValue
  | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return undefined;
  const raw = value as { min?: unknown; max?: unknown };
  const min = parseOptionalNumber(raw.min);
  const max = parseOptionalNumber(raw.max);
  if (min === undefined && max === undefined) return undefined;
  return { min, max };
}

function deserializeItemFilters(raw: ItemFilters): ItemFilters {
  const rawItemCategory = (raw as { itemCategory?: unknown }).itemCategory;
  const rawItemStatus = (raw as { itemStatus?: unknown }).itemStatus;
  const rawIncludeHidden = (raw as { includeHidden?: unknown }).includeHidden;

  return {
    ...raw,
    quantity: parseNumberRange((raw as { quantity?: unknown }).quantity),
    sampleQuantity: parseNumberRange(
      (raw as { sampleQuantity?: unknown }).sampleQuantity,
    ),
    weightedAverage: parseNumberRange(
      (raw as { weightedAverage?: unknown }).weightedAverage,
    ),
    itemCategory:
      rawItemCategory === ITEM_CATEGORY.material ||
      rawItemCategory === ITEM_CATEGORY.product
        ? rawItemCategory
        : undefined,
    itemStatus:
      rawItemStatus === ITEM_STATUS.active ||
      rawItemStatus === ITEM_STATUS.inactive ||
      rawItemStatus === ITEM_STATUS.discontinued
        ? rawItemStatus
        : undefined,
    lastUpdated: reviveDateRangeFromUnknown(raw.lastUpdated),
    includeHidden:
      typeof rawIncludeHidden === "boolean"
        ? rawIncludeHidden
        : rawIncludeHidden === "true"
          ? true
          : rawIncludeHidden === "false"
            ? false
            : undefined,
  };
}

export function ItemListPage() {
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
  const showCardView = useBreakpoint(BREAKPOINT_TRIGGERS.itemListCardView);

  const tableQuery = useTableQuerySearchParams<ItemFilters, ItemSortField>({
    initialFilters: {},
    deserializeFilters: deserializeItemFilters,
    useDebounceFilters: useAutoApplyFilters,
    useDebounceSorts: useAutoApplySorts,
    syncPaginationWithSearchParams: capabilities.pagination,
    syncFiltersWithSearchParams: capabilities.filters,
    syncSortsWithSearchParams: capabilities.sorts,
  });

  const { response, loading, fetching, error } = useItemList({
    query: tableQuery.query,
    options: queryOptions,
  });
  const items = response?.page.items ?? [];
  const total = response?.page.total ?? 0;
  const canViewItemDetail = response?.perms.canViewDetail ?? false;

  const { exportItems } = useItemExport({
    query: tableQuery.query,
    options: { ...queryOptions, pagination: false },
  });
  const errorMessage = error ? mapItemTableError(error) : undefined;

  const { displayData, displayTotal } = useItemListDisplay(
    items,
    total,
    tableQuery,
    clientSideQuery,
    capabilities,
    ITEM_SORT_CONFIG,
  );

  const handleViewDetail = (id: string) => {
    navigate(ROUTES.inventory.itemDetail.to(id));
  };

  async function handleItemExportQuery() {
    const result = await exportItems();

    if (result.error) {
      setExportError(mapItemExportError(result.error));
      return undefined;
    }

    if (!result.data || result.data.length === 0) {
      setExportError(translateKey(CK.noExportData));
      return undefined;
    }

    return result.data;
  }

  const handleFilterApply = useCallback(
    (next: ItemFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery.filters, tableQuery.updateFilters, tableQuery.areFiltersEqual],
  );

  const handleSortApply = useCallback(
    (next: Sort<ItemSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery.sorts, tableQuery.updateSorts, tableQuery.areSortsEqual],
  );

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(INV.item.pages.list)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.home.path}
          />

          {!loading && !error && !showIconButton && (
            <div className={styles.secondaryActions}>
              <ExcelExportButton<ItemExportDomain>
                getData={handleItemExportQuery}
                config={itemExcelExportConfig}
                onError={(nextError) =>
                  setExportError(
                    nextError ? mapItemExportError(nextError) : undefined,
                  )
                }
              />
            </div>
          )}
        </div>

        <div className={styles.rightHeaderSection}>
          {!loading && !error && useTableActions && !showIconButton && (
            <div className={styles.tableActions}>
              {capabilities.filters && (
                <ItemTableFilter
                  filters={tableQuery.filters}
                  onApply={handleFilterApply}
                  autoApply={useAutoApplyFilters}
                />
              )}
              {capabilities.sorts && (
                <ItemTableSort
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
            <ExcelExportButton<ItemExportDomain>
              getData={handleItemExportQuery}
              config={itemExcelExportConfig}
              iconOnly
              onError={(nextError) =>
                setExportError(
                  nextError ? mapItemExportError(nextError) : undefined,
                )
              }
            />
          </div>
          <div className={styles.xsActionsRight}>
            {useTableActions && capabilities.filters && (
              <ItemTableFilter
                filters={tableQuery.filters}
                onApply={handleFilterApply}
                autoApply={useAutoApplyFilters}
                iconOnly
              />
            )}
            {useTableActions && capabilities.sorts && (
              <ItemTableSort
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
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!items || items.length === 0}
        emptyMessage={translateKey(INV.item.errors.emptyList)}
      >
        {showCardView ? (
          <ItemCardList
            data={displayData}
            loading={fetching}
            onViewDetail={handleViewDetail}
            viewDetailDisabled={!canViewItemDetail}
          />
        ) : (
          <Card>
            <ItemTable
              data={displayData}
              total={displayTotal}
              page={tableQuery.page}
              pageSize={tableQuery.pageSize}
              loading={fetching}
              onPageChange={tableQuery.setPagination}
              onViewDetail={handleViewDetail}
              viewDetailDisabled={!canViewItemDetail}
              usePagination={capabilities.pagination}
            />
          </Card>
        )}
      </DataState>
    </section>
  );
}
