import { useCallback, useMemo } from "react";
import { type ItemOutboundUi } from "@/entities/item-outbound";
import { Heading } from "@/components/typography/heading";
import { TEXT_WEIGHTS } from "@/components/typography/text";
import { ExcelExportButton } from "@/components/composite/excel";
import { useTableQuery } from "@/hooks/query/useTableQuery";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui/breakpoint";
import { APP_CONFIG } from "@/data/config/app.config";
import { type Sort } from "@/types";
import { applyClientQuery } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  type OutboundNoteItemExportDomain,
  mapOutboundNoteItemRowsToExport,
  outboundNoteItemExcelExportConfig,
} from "./outbound-note-item-detail.export";
import { OutboundNoteItemDetailFilter } from "./outbound-note-item-detail-filter";
import { OutboundNoteItemDetailSort } from "./outbound-note-item-detail-sort";
import {
  createOutboundNoteItemFilterFn,
  mapOutboundNoteItemsToRows,
  OUTBOUND_NOTE_ITEM_QUERY_CAPABILITIES,
  OUTBOUND_NOTE_ITEM_SORT_CONFIG,
  type OutboundNoteItemFilters,
  type OutboundNoteItemSortField,
} from "./outbound-note-item-detail.types";
import { OutboundNoteItemDetailCard } from "./outbound-note-item-detail-card";
import { OutboundNoteItemDetailTable } from "./outbound-note-item-detail-table";
import styles from "./OutboundNoteItemDetailSubList.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;

type OutboundNoteItemDetailSubListProps = {
  items: ItemOutboundUi[];
};

export function OutboundNoteItemDetailSubList({
  items,
}: OutboundNoteItemDetailSubListProps) {
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;

  const rows = useMemo(() => mapOutboundNoteItemsToRows(items), [items]);

  const tableQuery = useTableQuery<
    OutboundNoteItemFilters,
    OutboundNoteItemSortField
  >({
    initialFilters: {},
  });

  const filterFn = useMemo(
    () => createOutboundNoteItemFilterFn(tableQuery.filters),
    [tableQuery.filters],
  );

  const { displayData } = useMemo(
    () =>
      applyClientQuery(rows, {
        enabled: true,
        capabilities: OUTBOUND_NOTE_ITEM_QUERY_CAPABILITIES,
        filterFn,
        sortConfig: OUTBOUND_NOTE_ITEM_SORT_CONFIG,
        sorts: tableQuery.sorts,
        page: tableQuery.page,
        pageSize: tableQuery.pageSize,
      }),
    [rows, filterFn, tableQuery.sorts, tableQuery.page, tableQuery.pageSize],
  );

  const handleFilterApply = useCallback(
    (next: OutboundNoteItemFilters) => {
      if (tableQuery.areFiltersEqual(tableQuery.filters, next)) return;
      tableQuery.updateFilters(next);
    },
    [tableQuery],
  );

  const handleSortApply = useCallback(
    (next: Sort<OutboundNoteItemSortField>[]) => {
      if (tableQuery.areSortsEqual(tableQuery.sorts, next)) return;
      tableQuery.updateSorts(next);
    },
    [tableQuery],
  );

  function getExportData(): OutboundNoteItemExportDomain[] {
    const { displayData: exportData } = applyClientQuery(rows, {
      enabled: true,
      capabilities: OUTBOUND_NOTE_ITEM_QUERY_CAPABILITIES,
      filterFn,
      sortConfig: OUTBOUND_NOTE_ITEM_SORT_CONFIG,
      sorts: tableQuery.sorts,
      page: tableQuery.page,
      pageSize: tableQuery.pageSize,
    });

    return mapOutboundNoteItemRowsToExport(exportData);
  }

  return (
    <div className={styles.container}>
      <Heading
        level={4}
        className={styles.sectionTitle}
        weight={TEXT_WEIGHTS.semibold}
      >
        {translateKey(OBN.labels.items)}
      </Heading>

      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<OutboundNoteItemExportDomain>
            getData={getExportData}
            config={outboundNoteItemExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>

        <div className={styles.actionsRight}>
          <OutboundNoteItemDetailFilter
            filters={tableQuery.filters}
            onApply={handleFilterApply}
            autoApply={useAutoApplyFilters}
            iconOnly={showIconButton}
          />
          <OutboundNoteItemDetailSort
            sorts={tableQuery.sorts}
            onApply={handleSortApply}
            autoApply={useAutoApplySorts}
            iconOnly={showIconButton}
          />
        </div>
      </div>

      {showCardView ? (
        <OutboundNoteItemDetailCard data={displayData} />
      ) : (
        <OutboundNoteItemDetailTable data={displayData} />
      )}
    </div>
  );
}
