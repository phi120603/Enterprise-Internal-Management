import { useNavigate, useParams } from "react-router-dom";
import { useWarehouseDetail } from "@/features/inventory/hooks/warehouse";
import { WarehouseDetail } from "@/features/inventory/components/warehouse";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./WarehouseDetailPage.module.css";
import { mapWarehouseDetailError } from "@/features/inventory/utils";
import { APP_CONFIG } from "@/data/config/app.config";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import {
  WAREHOUSE_TYPE,
  mapWarehouseDetailDomainToUi,
} from "@/entities/warehouse";
import { ITEM_CATEGORY, mapItemTableDomainToUi } from "@/entities/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

export function WarehouseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { response, loading, error } = useWarehouseDetail({ id: id ?? "" });
  const warehouse = response?.warehouse ?? null;
  const canUpdateWarehouse = response?.perms.canUpdate ?? false;

  const errorMessage = error ? mapWarehouseDetailError(error) : undefined;
  const warehouseUi = useMemo(
    () => (warehouse ? mapWarehouseDetailDomainToUi(warehouse) : undefined),
    [warehouse],
  );

  const displayItems = useMemo(() => {
    if (!warehouse) return [];

    const targetCategory =
      warehouse.warehouseType === WAREHOUSE_TYPE.material
        ? ITEM_CATEGORY.material
        : ITEM_CATEGORY.product;

    return warehouse.items
      .filter((item) => item.itemCategory === targetCategory)
      .map(mapItemTableDomainToUi);
  }, [warehouse]);

  const itemTableTitle =
    warehouse?.warehouseType === WAREHOUSE_TYPE.material
      ? translateKey(INV.item.labels.categoryMaterial)
      : translateKey(INV.item.labels.categoryProduct);

  const showIconButton = useIconButton();

  function handleViewItemDetail(itemId: string) {
    navigate(`${ROUTES.inventory.itemDetail.to(itemId)}?warehouseId=${id}`);
  }

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.inventory.warehouses.path}
        backText={MESSAGES.navigation.backToList.warehouse}
        message={translateKey(INV.warehouse.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(INV.warehouse.pages.detail)}
            backText={MESSAGES.navigation.backToList.warehouse}
            backHref={ROUTES.inventory.warehouses.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && !APP_CONFIG.prototype.hideUpdateWarehouse && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.inventory.updateWarehouse.path.replace(":id", id)}
                disabled={!canUpdateWarehouse}
              />
            </div>
          )}
          {showIconButton && !APP_CONFIG.prototype.hideUpdateWarehouse && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.inventory.updateWarehouse.path.replace(":id", id)}
                  disabled={!canUpdateWarehouse}
                  iconOnly
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!warehouse}
        emptyMessage={translateKey(INV.warehouse.errors.notFound)}
      >
        <WarehouseDetail
          warehouseUi={warehouseUi!}
          items={displayItems}
          itemTableTitle={itemTableTitle}
          onViewItemDetail={handleViewItemDetail}
        />
      </DataState>
    </section>
  );
}
