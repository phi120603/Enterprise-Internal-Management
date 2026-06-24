import {
  type SketchTableUi,
  sketchExcelExportConfig,
  type SketchExportDomain,
  DEFAULT_SKETCH_FORM,
  mapSketchFormToSavedData,
} from "@/entities/sketch";
import { type DraftStatus, type DraftUiStatus } from "@/entities/draft";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { SketchTable } from "@/features/rd/components/sketch/sketch-table/SketchTable";
import { SketchCardList } from "@/features/rd/components/sketch/sketch-card-list/SketchCardList";
import { SketchTableFilter } from "@/features/rd/components/sketch/sketch-table/SketchTableFilter";
import { SketchTableSort } from "@/features/rd/components/sketch/sketch-table/SketchTableSort";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { useSketchSubList } from "@/features/rd/hooks/sketch";
import { useIconButton, useDetailSubListCardView } from "@/hooks/ui";
import { APP_CONFIG } from "@/data/config/app.config";
import { AddDataButton } from "@/components/composite/buttons/add-data-button/AddDataButton";
import { setFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { ROUTES } from "@/data/config/routing/routes";
import styles from "./SketchSubList.module.css";

type SketchSubListProps = {
  sketches: SketchTableUi[];
  draftId?: string;
  draftName?: string;
  draftStatus?: DraftStatus | DraftUiStatus;
  proposalId?: string;
  disableViewDetail?: boolean;
  disableCreateSketch?: boolean;
  onViewDetail?: (id: string) => void;
};

export function SketchSubList({
  sketches,
  draftId,
  draftName,
  draftStatus,
  proposalId,
  disableViewDetail = false,
  disableCreateSketch = false,
  onViewDetail,
}: SketchSubListProps) {
  void draftStatus;
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const canAddSketch = !disableCreateSketch;
  const addSketchState = proposalId
    ? { from: "proposal", proposalId, draftId, draftName }
    : draftId
      ? { from: "draft", draftId, draftName }
      : undefined;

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
  } = useSketchSubList({ sketches });

  function getExportData(): SketchExportDomain[] {
    return allData.map((s) => ({
      id: s.id,
      name: s.name,
      type: s.type,
      draftName: "",
      qualify: "",
      note: "",
    }));
  }

  function handleCreateSketch() {
    setFormData(
      LOCAL_STORAGE_KEYS.SKETCH_FORM,
      mapSketchFormToSavedData({
        ...DEFAULT_SKETCH_FORM,
        draftId: draftId ?? "",
      }),
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<SketchExportDomain>
            getData={getExportData}
            config={sketchExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          {!showIconButton && (
            <div className={styles.actionsRightTop}>
              <AddDataButton
                to={ROUTES.rd.createSketch.path}
                disabled={!canAddSketch}
                onClick={handleCreateSketch}
                state={addSketchState}
              />
            </div>
          )}
          <div className={styles.actionsRightBottom}>
            {showIconButton && (
              <AddDataButton
                to={ROUTES.rd.createSketch.path}
                iconOnly
                disabled={!canAddSketch}
                onClick={handleCreateSketch}
                state={addSketchState}
              />
            )}
            <SketchTableFilter
              filters={filters}
              onApply={handleFilterChange}
              autoApply={useAutoApplyFilters}
              iconOnly={showIconButton}
              className={styles.stackedActionButton}
            />
            <SketchTableSort
              sorts={sorts}
              onApply={handleSortApply}
              autoApply={useAutoApplySorts}
              iconOnly={showIconButton}
              className={styles.stackedActionButton}
            />
          </div>
        </div>
      </div>

      {showCardView ? (
        <SketchCardList
          data={data}
          onViewDetail={onViewDetail}
          disableViewDetail={disableViewDetail}
        />
      ) : (
        <SketchTable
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
