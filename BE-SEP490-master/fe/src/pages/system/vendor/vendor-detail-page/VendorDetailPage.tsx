import { useLocation, useParams } from "react-router-dom";
import { useVendorDetail } from "@/features/system/hooks/vendor";
import { VendorDetail } from "@/features/system/components/vendor";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./VendorDetailPage.module.css";
import { mapVendorDetailError } from "@/features/system/utils/vendor";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapVendorDetailDomainToUi } from "@/entities/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const BOD = LOCALE_KEYS.bod;

export function VendorDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    itemId?: string;
    warehouseId?: string | null;
  } | null;
  const fromItemDetail =
    locationState?.from === "item-detail" && !!locationState?.itemId;
  const itemId = locationState?.itemId ?? "";
  const warehouseId = locationState?.warehouseId ?? null;
  const itemDetailHref = warehouseId
    ? `${ROUTES.inventory.itemDetail.to(itemId)}?warehouseId=${warehouseId}`
    : ROUTES.inventory.itemDetail.to(itemId);
  const resolvedBackHref = fromItemDetail
    ? itemDetailHref
    : ROUTES.system.vendors.path;
  const resolvedBackText = fromItemDetail
    ? MESSAGES.navigation.backToDetail.item
    : MESSAGES.navigation.backToList.vendor;

  const { vendor, perms, loading, error } = useVendorDetail({ id: id ?? "" });
  const errorMessage = error ? mapVendorDetailError(error) : undefined;
  const vendorUi = useMemo(
    () => (vendor ? mapVendorDetailDomainToUi(vendor) : undefined),
    [vendor],
  );
  const showIconButton = useIconButton();

  if (!id) {
    return (
      <InvalidIdState
        backHref={resolvedBackHref}
        backText={resolvedBackText}
        message={translateKey(BOD.vendor.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(BOD.vendor.pages.detail)}
            backText={resolvedBackText}
            backHref={resolvedBackHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && perms?.canUpdate !== false && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.system.updateVendor.path.replace(":id", id)}
              />
            </div>
          )}
          {showIconButton && perms?.canUpdate !== false && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.system.updateVendor.path.replace(":id", id)}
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
        isEmpty={!vendor}
        emptyMessage={translateKey(BOD.vendor.errors.notFound)}
      >
        <VendorDetail
          vendor={vendor!}
          vendorUi={vendorUi!}
          canViewItemDetail={perms?.canViewItemDetail}
          canViewRecordDetail={perms?.canViewRecordDetail}
        />
      </DataState>
    </section>
  );
}
