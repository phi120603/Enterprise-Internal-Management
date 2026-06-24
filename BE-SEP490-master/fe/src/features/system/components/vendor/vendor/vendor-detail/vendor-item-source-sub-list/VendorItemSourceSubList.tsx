import { useNavigate } from "react-router-dom";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { TableCardList } from "@/components/composite/table-card-list";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { ExcelExportButton } from "@/components/composite/excel";
import { APP_CONFIG } from "@/data/config/app.config";
import { ROUTES } from "@/data/config/routing/routes";
import {
  type VendorItemSourceDomain,
  vendorItemSourceExcelExportConfig,
  type VendorItemSourceExportDomain,
} from "@/entities/vendor";
import { useVendorItemSourceList } from "@/features/system/hooks/vendor";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VendorItemSourceCard } from "./vendor-item-source-card";
import { VendorItemSourceFilter } from "./vendor-item-source-filter";
import { VendorItemSourceSort } from "./vendor-item-source-sort/VendorItemSourceSort";
import { VendorItemSourceTable } from "./vendor-item-source-table";
import styles from "./ItemVendorSourceSubList.module.css";

const CK = LOCALE_KEYS.common;

type VendorItemSourceSubListProps = {
  vendorId: string;
  itemSources: VendorItemSourceDomain[];
};

export function VendorItemSourceSubList({
  vendorId,
  itemSources,
}: VendorItemSourceSubListProps) {
  const navigate = useNavigate();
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
  } = useVendorItemSourceList({ itemSources });

  function getExportData(): VendorItemSourceExportDomain[] {
    return allData.map((source) => ({
      itemCode: source.itemCode,
      itemName: source.itemName,
      itemSkuCode: source.itemSkuCode,
      price: source.price,
      importedQuantity: source.importedQuantity,
      deliveryDate: source.deliveryDate,
    }));
  }

  function handleViewDetail(id: string) {
    navigate(ROUTES.inventory.itemDetail.to(id), {
      state: {
        from: "vendor",
        vendorId,
      },
    });
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<VendorItemSourceExportDomain>
            getData={getExportData}
            config={vendorItemSourceExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          <VendorItemSourceFilter
            filters={filters}
            onApply={handleFilterChange}
            autoApply={useAutoApplyFilters}
            iconOnly={showIconButton}
          />
          <VendorItemSourceSort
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
              <VendorItemSourceCard
                key={`${source.itemCode}-${index}`}
                source={source}
                onViewDetail={handleViewDetail}
              />
            )}
            emptyMessage={translateKey(CK.noData)}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <VendorItemSourceTable data={data} onViewDetail={handleViewDetail} />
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
