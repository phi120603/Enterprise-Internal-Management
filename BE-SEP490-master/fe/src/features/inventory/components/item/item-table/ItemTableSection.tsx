import { useCallback, useMemo, useState } from "react";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { applyClientQuery, makeStringFilterFn } from "@/utils";
import {
  ITEM_SORT_CONFIG,
  type ItemExportDomain,
  type ItemFilters,
  type ItemSortField,
  type ItemTableUi,
  itemExcelExportConfig,
} from "@/entities/item";
import { type Sort } from "@/types";
import { ItemTable } from "./ItemTable";
import { ItemTableFilter } from "./ItemTableFilter";
import { ItemTableSort } from "./ItemTableSort";
import { ExcelExportButton } from "@/components/composite/excel";
import { Card } from "@/components/ui/card";
import { useIconButton } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./ItemTableSection.module.css";

const INV = LOCALE_KEYS.inventory;

const CAPABILITIES = { filters: true, sorts: true, pagination: true } as const;

type ItemTableSectionProps = {
  title: string;
  items: ItemTableUi[];
  onViewDetail?: (id: string) => void;
};

function mapItemUiToExport(item: ItemTableUi): ItemExportDomain {
  return {
    id: item.id,
    image: item.imageUrl,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    quantity: item.quantity,
    sampleQuantity: item.sampleQuantity,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: item.itemCategory,
    itemStatus: item.itemStatus,
    lastUpdated: item.lastUpdatedAt,
  };
}

export function ItemTableSection({
  title,
  items,
  onViewDetail,
}: ItemTableSectionProps) {
  const [, setExportError] = useState<string | undefined>();
  const showIconButton = useIconButton();

  const tableQuery = useTableQuery<ItemFilters, ItemSortField>({
    initialFilters: {},
    useDebounceFilters: true,
  });

  const { displayData, displayTotal } = useMemo(
    () =>
      applyClientQuery(items, {
        enabled: true,
        capabilities: CAPABILITIES,
        filterFn: makeStringFilterFn((i) => i.name, tableQuery.filters.name),
        sortConfig: ITEM_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [
      items,
      tableQuery.filters,
      tableQuery.sorts,
      tableQuery.page,
      tableQuery.pageSize,
    ],
  );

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

  function handleGetExportData() {
    const { displayData: filteredData } = applyClientQuery(items, {
      enabled: true,
      capabilities: { filters: true, sorts: true, pagination: false },
      filterFn: makeStringFilterFn((i) => i.name, tableQuery.filters.name),
      sortConfig: ITEM_SORT_CONFIG,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });

    if (filteredData.length === 0) return undefined;
    return filteredData.map(mapItemUiToExport);
  }

  const exportButton = (
    <ExcelExportButton<ItemExportDomain>
      getData={handleGetExportData}
      config={itemExcelExportConfig}
      iconOnly={showIconButton}
      onError={(err) =>
        setExportError(
          err ? translateKey(INV.item.errors.exportFailed) : undefined,
        )
      }
    />
  );

  const filterButton = (
    <ItemTableFilter
      filters={tableQuery.filters}
      onApply={handleFilterApply}
      autoApply
      iconOnly={showIconButton}
    />
  );

  const sortButton = (
    <ItemTableSort
      sorts={tableQuery.sorts}
      onApply={handleSortApply}
      iconOnly={showIconButton}
    />
  );

  return (
    <Card title={title}>
      {!showIconButton && (
        <div className={styles.header}>
          <div className={styles.secondaryActions}>{exportButton}</div>
          <div className={styles.tableActions}>
            {filterButton}
            {sortButton}
          </div>
        </div>
      )}

      {showIconButton && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsLeft}>{exportButton}</div>
          <div className={styles.xsActionsRight}>
            {filterButton}
            {sortButton}
          </div>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <ItemTable
          data={displayData}
          total={displayTotal}
          page={tableQuery.page}
          pageSize={tableQuery.pageSize}
          onPageChange={tableQuery.setPagination}
          onViewDetail={onViewDetail}
        />
      </div>
    </Card>
  );
}
