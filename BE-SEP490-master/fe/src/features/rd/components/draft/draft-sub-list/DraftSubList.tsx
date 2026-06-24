import {
  type DraftTableUi,
  draftExcelExportConfig,
  type DraftExportDomain,
  DEFAULT_DRAFT_FORM,
  mapDraftFormToSavedData,
} from "@/entities/draft";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { DraftTable } from "../draft-table";
import { DraftCardList } from "../draft-card-list";
import { DraftTableFilter } from "../draft-table/DraftTableFilter";
import { DraftTableSort } from "../draft-table/DraftTableSort";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { useDraftSubList } from "@/features/rd/hooks/draft";
import {
  useIconButton,
  useListCardView,
  useDetailSubListCardView,
} from "@/hooks/ui";
import { APP_CONFIG } from "@/data/config/app.config";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { setFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { ROUTES } from "@/data/config/routing/routes";

import styles from "./DraftSubList.module.css";

type DraftSubListProps = {
  drafts: DraftTableUi[];
  collectionId?: string;
  collectionName?: string;
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
  disableCreateDraft?: boolean;
  useDetailCardBreakpoint?: boolean;
};

export function DraftSubList({
  drafts,
  collectionId,
  collectionName,
  onViewDetail,
  disableViewDetail = false,
  disableCreateDraft = false,
  useDetailCardBreakpoint = false,
}: DraftSubListProps) {
  const listCardView = useListCardView();
  const detailSubListCardView = useDetailSubListCardView();
  const showCardView = useDetailCardBreakpoint
    ? detailSubListCardView
    : listCardView;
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
  } = useDraftSubList({ drafts });

  function getExportData(): DraftExportDomain[] {
    return allData.map((d) => ({
      id: d.id,
      name: d.name,
      collection: d.collection,
      version: d.version,
      status: d.status,
      description: "",
    }));
  }

  function handleCreateDraft() {
    setFormData(
      LOCAL_STORAGE_KEYS.DRAFT_FORM,
      mapDraftFormToSavedData({
        ...DEFAULT_DRAFT_FORM,
        collectionId: collectionId ?? "",
      }),
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<DraftExportDomain>
            getData={getExportData}
            config={draftExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          {!showIconButton && (
            <div className={styles.actionsRightTop}>
              <AddDataButton
                to={ROUTES.rd.createDraft.path}
                disabled={disableCreateDraft}
                onClick={handleCreateDraft}
                state={
                  collectionId
                    ? { from: "collection", collectionId, collectionName }
                    : undefined
                }
              />
            </div>
          )}
          <div className={styles.actionsRightBottom}>
            {showIconButton && (
              <AddDataButton
                to={ROUTES.rd.createDraft.path}
                iconOnly
                disabled={disableCreateDraft}
                onClick={handleCreateDraft}
                state={
                  collectionId
                    ? { from: "collection", collectionId, collectionName }
                    : undefined
                }
              />
            )}
            <DraftTableFilter
              filters={filters}
              onApply={handleFilterChange}
              autoApply={useAutoApplyFilters}
              iconOnly={showIconButton}
            />
            <DraftTableSort
              sorts={sorts}
              onApply={handleSortApply}
              autoApply={useAutoApplySorts}
              iconOnly={showIconButton}
            />
          </div>
        </div>
      </div>

      {showCardView ? (
        <DraftCardList
          data={data}
          onViewDetail={onViewDetail}
          disableViewDetail={disableViewDetail}
        />
      ) : (
        <DraftTable
          data={data}
          total={total}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onViewDetail={onViewDetail}
          disableViewDetail={disableViewDetail}
          usePagination={false}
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
