import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { TableCardList } from "@/components/composite/table-card-list";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import {
  type ItemVendorSourceDomain,
  itemVendorSourceExcelExportConfig,
  type ItemVendorSourceExportDomain,
} from "@/entities/item";
import { ExcelExportButton } from "@/components/composite/excel";
import { useItemVendorSourceList } from "@/features/inventory/hooks/item";
import { useIconButton, useDetailSubListCardView } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { APP_CONFIG } from "@/data/config/app.config";
import { ItemVendorSourceTable } from "./item-vendor-source-table";
import { ItemVendorSourceCard } from "./item-vendor-source-card";
import { ItemVendorSourceFilter } from "./item-vendor-source-filter";
import { ItemVendorSourceSort } from "./item-vendor-source-sort";
import styles from "./ItemVendorSourceSubList.module.css";

const CK = LOCALE_KEYS.common;

type ItemVendorSourceSubListProps = {
  vendorSources: ItemVendorSourceDomain[];
  onViewDetail?: (vendorId: string) => void;
  disableViewDetail?: boolean;
};

export function ItemVendorSourceSubList({
  vendorSources,
  onViewDetail,
  disableViewDetail = false,
}: ItemVendorSourceSubListProps) {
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
  } = useItemVendorSourceList({ vendorSources });

  function getExportData(): ItemVendorSourceExportDomain[] {
    return allData.map((s) => ({
      vendorName: s.vendor.vendorName,
      vendorType: s.vendor.vendorType,
      price: s.price,
      importedQuantity: s.importedQuantity,
      deliveryDate: s.deliveryDate,
    }));
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<ItemVendorSourceExportDomain>
            getData={getExportData}
            config={itemVendorSourceExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          <ItemVendorSourceFilter
            filters={filters}
            onApply={handleFilterChange}
            autoApply={useAutoApplyFilters}
            iconOnly={showIconButton}
          />
          <ItemVendorSourceSort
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
            renderCard={(source, index) => (
              <ItemVendorSourceCard
                key={`${source.vendor.vendorId}-${index}`}
                source={source}
                onViewDetail={onViewDetail}
                disableViewDetail={disableViewDetail}
              />
            )}
            emptyMessage={translateKey(CK.noData)}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <ItemVendorSourceTable
          data={data}
          onViewDetail={onViewDetail}
          disableViewDetail={disableViewDetail}
        />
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
