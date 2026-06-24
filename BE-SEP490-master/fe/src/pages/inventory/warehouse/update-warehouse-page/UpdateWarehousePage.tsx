import { WarehouseForm } from "@/features/inventory/components/warehouse";
import { useUpdateWarehouseMutation } from "@/features/inventory/hooks/mutation/warehouse";
import { useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  mapWarehouseDomainToForm,
  type WarehouseFormData,
} from "@/entities/warehouse";
import styles from "./UpdateWarehousePage.module.css";
import { useWarehouseUpdateContext } from "@/features/inventory/hooks/warehouse";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapWarehouseDetailError,
  mapUpdateWarehouseError,
} from "@/features/inventory/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { useDirtyFormNavigation } from "@/hooks/ui";

const INV = LOCALE_KEYS.inventory;

export function UpdateWarehousePage() {
  const { id } = useParams<{ id: string }>();

  const { warehouse, loading, error } = useWarehouseUpdateContext({
    id: id ?? "",
  });
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const errorMessage = error ? mapWarehouseDetailError(error) : undefined;

  const initialWarehouseFormValues = useMemo(
    () => (warehouse ? mapWarehouseDomainToForm(warehouse) : undefined),
    [warehouse],
  );

  const updateWarehouseMutation = useUpdateWarehouseMutation();

  const handleSubmit = async (data: WarehouseFormData) => {
    setApiError(undefined);

    try {
      await updateWarehouseMutation.mutateAsync({
        id: id!,
        data,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.inventory.warehouseDetail.path.replace(":id", id!),
      });
    } catch (err) {
      const message = mapUpdateWarehouseError(err);
      setApiError(message);
    }
  };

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
        <PageTitle
          title={translateKey(INV.warehouse.pages.update)}
          backText={MESSAGES.navigation.backToDetail.warehouse}
          backHref={ROUTES.inventory.warehouseDetail.path.replace(":id", id)}
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!warehouse}
        emptyMessage={translateKey(INV.warehouse.errors.notFound)}
      >
        <WarehouseForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialWarehouseFormValues!}
          onSubmit={handleSubmit}
          pending={updateWarehouseMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
        />
      </DataState>
    </section>
  );
}
