import { useNavigate } from "react-router-dom";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { TableCardList } from "@/components/composite/table-card-list";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { ExcelExportButton } from "@/components/composite/excel";
import { APP_CONFIG } from "@/data/config/app.config";
import { ROUTES } from "@/data/config/routing/routes";
import {
  type VendorRecordDomain,
  vendorRecordExcelExportConfig,
  type VendorRecordExportDomain,
} from "@/entities/vendor";
import { useVendorRecordList } from "@/features/system/hooks/vendor";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui";
import { assertMapped, formatDateISOToVN } from "@/utils";
import { APPLICATION_STATUS_DOMAIN_TO_UI } from "@/features/application/entities/application";
import { RECORD_TYPE_DOMAIN_TO_UI } from "@/features/application/entities/record";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VendorRecordCard } from "./vendor-record-card";
import { VendorRecordFilter } from "./vendor-record-filter";
import { VendorRecordSort } from "./vendor-record-sort";
import { VendorRecordTable } from "./vendor-record-table";
import styles from "./VendorRecordSubList.module.css";

const CK = LOCALE_KEYS.common;

type VendorRecordSubListProps = {
  vendorId: string;
  records: VendorRecordDomain[];
};

export function VendorRecordSubList({
  vendorId,
  records,
}: VendorRecordSubListProps) {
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
  } = useVendorRecordList({ records });

  function getExportData(): VendorRecordExportDomain[] {
    return allData.map((record) => ({
      recordTitle: record.recordTitle,
      type: assertMapped(
        RECORD_TYPE_DOMAIN_TO_UI[record.type],
        `Unknown record type: ${record.type}`,
      ),
      applicationStatus: assertMapped(
        APPLICATION_STATUS_DOMAIN_TO_UI[record.applicationStatus],
        `Unknown application status: ${record.applicationStatus}`,
      ),
      createdAt: formatDateISOToVN(record.createdAt),
    }));
  }

  function handleViewDetail(id: string) {
    navigate(ROUTES.application.recordDetail.to(id), {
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
          <ExcelExportButton<VendorRecordExportDomain>
            getData={getExportData}
            config={vendorRecordExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          <VendorRecordFilter
            filters={filters}
            onApply={handleFilterChange}
            autoApply={useAutoApplyFilters}
            iconOnly={showIconButton}
          />
          <VendorRecordSort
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
            renderCard={(record, index) => (
              <VendorRecordCard
                key={`${record.recordId}-${index}`}
                record={record}
                onViewDetail={handleViewDetail}
              />
            )}
            emptyMessage={translateKey(CK.noData)}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <VendorRecordTable data={data} onViewDetail={handleViewDetail} />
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
