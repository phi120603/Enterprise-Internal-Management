import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { TableCardList } from "@/components/composite/table-card-list";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import {
  type ItemOutboundDomain,
  itemOutboundExcelExportConfig,
  type ItemOutboundExportDomain,
} from "@/entities/item";
import { ExcelExportButton } from "@/components/composite/excel";
import { useItemOutboundList } from "@/features/inventory/hooks/item";
import { useIconButton, useDetailSubListCardView } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { APP_CONFIG } from "@/data/config/app.config";
import { ItemOutboundTable } from "./item-outbound-table";
import { ItemOutboundCard } from "./item-outbound-card";
import { ItemOutboundFilter } from "./item-outbound-filter";
import { ItemOutboundSort } from "./item-outbound-sort";
import styles from "./ItemOutboundSubList.module.css";

const CK = LOCALE_KEYS.common;

type ItemOutboundSubListProps = {
  itemOutbounds: ItemOutboundDomain[];
  onViewDetail?: (outboundNoteId: string) => void;
  disableViewDetail?: boolean;
};

export function ItemOutboundSubList({
  itemOutbounds,
  onViewDetail,
  disableViewDetail = false,
}: ItemOutboundSubListProps) {
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;

  const {
    data,
    allData,
    total,
    page,
    pageSize,
    totalPages,
    filters,
    sorts,
    handleFilterChange,
    handleSortApply,
    setPage,
  } = useItemOutboundList({ itemOutbounds });

  function getExportData(): ItemOutboundExportDomain[] {
    return allData.map((o) => ({
      outboundNoteId: o.outboundNote.outboundNoteId,
      outboundNoteTitle: o.outboundNote.outboundNoteTitle,
      exportQuantity: o.exportQuantity,
      createdAt: o.createdAt,
    }));
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<ItemOutboundExportDomain>
            getData={getExportData}
            config={itemOutboundExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          <ItemOutboundFilter
            filters={filters}
            onApply={handleFilterChange}
            autoApply={useAutoApplyFilters}
            iconOnly={showIconButton}
          />
          <ItemOutboundSort
            sorts={sorts}
            onApply={handleSortApply}
            autoApply={useAutoApplySorts}
            iconOnly={showIconButton}
          />
        </div>
      </div>

      {showCardView ? (
        data.length === 0 ? (
          <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
            {translateKey(CK.noData)}
          </Text>
        ) : (
          <TableCardList
            data={data}
            renderCard={(outbound, index) => (
              <ItemOutboundCard
                key={`${outbound.outboundNote.outboundNoteId}-${index}`}
                outbound={outbound}
                onViewDetail={onViewDetail}
                disableViewDetail={disableViewDetail}
              />
            )}
            emptyMessage={translateKey(CK.noData)}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <ItemOutboundTable data={data} onViewDetail={onViewDetail} disableViewDetail={disableViewDetail} />
      )}

      {total > 0 && (
        <div className={styles.paginationRow}>
          <PaginationInfo page={page} pageSize={pageSize} totalItems={total} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
