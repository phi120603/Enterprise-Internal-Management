import {
  type FabricCategorySketchUi,
  type FabricCategorySketchExportDomain,
  fabricCategorySketchExcelExportConfig,
} from "@/entities/sketch";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { ExcelExportButton } from "@/components/composite/excel/ExcelExportButton";
import { useFabricCategorySketchViewSubList } from "@/features/rd/hooks/sketch";
import { useIconButton, useDetailSubListCardView } from "@/hooks/ui";
import { APP_CONFIG } from "@/data/config/app.config";
import { ROUTES } from "@/data/config/routing/routes";
import { useNavigate } from "react-router-dom";
import { FabricCategorySketchViewTable } from "./FabricCategorySketchViewTable";
import { FabricCategorySketchViewCardList } from "./FabricCategorySketchViewCardList";
import { FabricCategorySketchViewFilter } from "./FabricCategorySketchViewFilter";
import { FabricCategorySketchViewSort } from "./FabricCategorySketchViewSort";
import styles from "./FabricCategorySketchViewSubList.module.css";

type FabricCategorySketchViewSubListProps = {
  fabrics: FabricCategorySketchUi[];
};

export function FabricCategorySketchViewSubList({
  fabrics,
}: FabricCategorySketchViewSubListProps) {
  const showCardView = useDetailSubListCardView();
  const showIconButton = useIconButton();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const navigate = useNavigate();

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
  } = useFabricCategorySketchViewSubList({ fabrics });

  function getExportData(): FabricCategorySketchExportDomain[] {
    return allData.map((f) => ({
      id: f.id,
      name: f.name,
      code: f.code,
      material: f.material,
      unit: f.unit,
      qualify: f.qualify,
      note: f.note,
    }));
  }

  function handleViewDetail(id: string) {
    navigate(ROUTES.fabricCategory.fabricDetail.to(id));
  }

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <div className={styles.actionsLeft}>
          <ExcelExportButton<FabricCategorySketchExportDomain>
            getData={getExportData}
            config={fabricCategorySketchExcelExportConfig}
            iconOnly={showIconButton}
          />
        </div>
        <div className={styles.actionsRight}>
          <div className={styles.actionsRightBottom}>
            <FabricCategorySketchViewFilter
              filters={filters}
              onApply={handleFilterChange}
              autoApply={useAutoApplyFilters}
              iconOnly={showIconButton}
              className={styles.stackedActionButton}
            />
            <FabricCategorySketchViewSort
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
        <FabricCategorySketchViewCardList
          data={data}
          onViewDetail={handleViewDetail}
        />
      ) : (
        <FabricCategorySketchViewTable
          data={data}
          page={page}
          pageSize={pageSize}
          onViewDetail={handleViewDetail}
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
