import {
  useParams,
  useSearchParams,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useItemDetail } from "@/features/inventory/hooks/item";
import { ItemDetail } from "@/features/inventory/components/item";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./ItemDetailPage.module.css";
import { mapItemDetailError } from "@/features/inventory/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapItemDetailDomainToUi } from "@/entities/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

export function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    vendorId?: string;
  } | null;
  const warehouseId = searchParams.get("warehouseId");
  const from = locationState?.from;
  const vendorId = locationState?.vendorId;
  const fromHome = from === "home";

  const backHref = fromHome
    ? ROUTES.home.path
    : from === "vendor" && vendorId
      ? ROUTES.system.vendorDetail.to(vendorId)
      : warehouseId
        ? ROUTES.inventory.warehouseDetail.to(warehouseId)
        : ROUTES.inventory.items.path;
  const backText = fromHome
    ? MESSAGES.navigation.backToList.home
    : from === "vendor"
      ? MESSAGES.navigation.backToDetail.vendor
      : warehouseId
        ? MESSAGES.navigation.backToDetail.warehouse
        : MESSAGES.navigation.backToList.item;

  const { response, loading, error } = useItemDetail({
    id: id ?? "",
    warehouseId: warehouseId ?? undefined,
  });
  const item = response?.item ?? null;
  const canUpdateItem = response?.perms.canUpdate ?? false;
  const canViewVendorDetail = response?.perms.canViewVendorDetail ?? false;
  const canViewOutboundNoteDetail =
    response?.perms.canViewOutboundNoteDetail ?? false;
  const errorMessage = error ? mapItemDetailError(error) : undefined;
  const itemUi = useMemo(
    () => (item ? mapItemDetailDomainToUi(item) : undefined),
    [item],
  );
  const showIconButton = useIconButton();
  const navigate = useNavigate();
  const itemId = id ?? "";

  function handleViewVendorDetail(vendorId: string) {
    navigate(ROUTES.system.vendorDetail.to(vendorId), {
      state: {
        from: "item-detail",
        itemId,
        warehouseId,
      },
    });
  }

  function handleViewOutboundDetail(outboundNoteId: string) {
    navigate(ROUTES.application.outboundNoteDetail.to(outboundNoteId), {
      state: {
        from: "item-detail",
        itemId,
        warehouseId,
      },
    });
  }

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(INV.item.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(INV.item.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={`${ROUTES.inventory.updateItem.path.replace(":id", id)}${warehouseId ? `?warehouseId=${warehouseId}` : ""}`}
                disabled={!canUpdateItem}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={`${ROUTES.inventory.updateItem.path.replace(":id", id)}${warehouseId ? `?warehouseId=${warehouseId}` : ""}`}
                  iconOnly
                  disabled={!canUpdateItem}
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
        isEmpty={!item}
        emptyMessage={translateKey(INV.item.errors.notFound)}
      >
        <ItemDetail
          itemUi={itemUi!}
          vendorSources={item?.vendorSources ?? []}
          sampleVendorSources={item?.sampleVendorSources ?? []}
          itemOutbounds={item?.itemOutbounds ?? []}
          sampleItemOutbounds={item?.sampleItemOutbounds ?? []}
          onViewVendorDetail={handleViewVendorDetail}
          onViewOutboundDetail={handleViewOutboundDetail}
          disableViewVendorDetail={!canViewVendorDetail}
          disableViewOutboundDetail={!canViewOutboundNoteDetail}
        />
      </DataState>
    </section>
  );
}
