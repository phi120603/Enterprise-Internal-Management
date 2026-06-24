import { WarehouseForm } from "@/features/inventory/components/warehouse";
import { useCreateWarehouseMutation } from "@/features/inventory/hooks/mutation/warehouse";
import { useWarehouseCreateContext } from "@/features/inventory/hooks/warehouse";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type WarehouseFormData } from "@/entities/warehouse";
import styles from "./CreateWarehousePage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useState } from "react";
import { mapCreateWarehouseError } from "@/features/inventory/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useDirtyFormNavigation } from "@/hooks/ui";

const INV = LOCALE_KEYS.inventory;

export function CreateWarehousePage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  useWarehouseCreateContext();
  const createWarehouseMutation = useCreateWarehouseMutation();

  const handleSubmit = async (data: WarehouseFormData) => {
    setApiError(undefined);

    try {
      const newWarehouse = await createWarehouseMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.WAREHOUSE_FORM);
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.inventory.warehouseDetail.to(newWarehouse.id),
      });
    } catch (err) {
      const message = mapCreateWarehouseError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(INV.warehouse.pages.create)}
          backText={MESSAGES.navigation.backToList.warehouse}
          backHref={ROUTES.inventory.warehouses.path}
        />
      </div>

      <WarehouseForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createWarehouseMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={setIsFormDirty}
      />
    </section>
  );
}
