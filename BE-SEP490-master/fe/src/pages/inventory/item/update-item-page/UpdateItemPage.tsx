import { ItemForm } from "@/features/inventory/components/item";
import { useUpdateItemMutation } from "@/features/inventory/hooks/mutation/item";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { mapItemDomainToForm, type ItemFormData } from "@/entities/item";
import styles from "./UpdateItemPage.module.css";
import { useItemUpdateContext } from "@/features/inventory/hooks/item";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapItemDetailError,
  mapUpdateItemError,
} from "@/features/inventory/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";

const INV = LOCALE_KEYS.inventory;

export function UpdateItemPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const warehouseId = searchParams.get("warehouseId");
  const warehouseQuery = warehouseId ? `?warehouseId=${warehouseId}` : "";

  const navigate = useNavigate();

  const { item, loading, error } = useItemUpdateContext({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapItemDetailError(error) : undefined;

  const {
    imageFile,
    imagePreviewUrl,
    flowState,
    openImageInput,
    handleCapture,
    handleUpload,
    chooseCamera,
    chooseUpload,
    switchToCamera,
    switchToUpload,
    close,
  } = useImageInputFlow();

  const initialItemFormValues = useMemo(
    () => (item ? mapItemDomainToForm(item) : undefined),
    [item],
  );

  const updateItemMutation = useUpdateItemMutation();

  const handleSubmit = async (data: ItemFormData) => {
    setApiError(undefined);

    try {
      await updateItemMutation.mutateAsync({
        id: id!,
        data,
        file: imageFile,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      navigate(`${ROUTES.inventory.itemDetail.to(id!)}${warehouseQuery}`);
    } catch (err) {
      const message = mapUpdateItemError(err);
      setApiError(message);
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.inventory.warehouses.path}
        backText={MESSAGES.navigation.backToList.warehouse}
        message={translateKey(INV.item.errors.invalidId)}
      />
    );
  }

  return (
    <>
      <section className={styles.pageContent}>
        <div className={styles.header}>
          <PageTitle
            title={translateKey(INV.item.pages.update)}
            backText={MESSAGES.navigation.backToDetail.item}
            backHref={`${ROUTES.inventory.itemDetail.to(id)}${warehouseQuery}`}
          />
        </div>

        <DataState
          loading={loading}
          error={!!error}
          errorMessage={errorMessage}
          isEmpty={!item}
          emptyMessage={translateKey(INV.item.errors.notFound)}
        >
          <ItemForm
            mode={DATA_FORM_MODES.update}
            initialValues={initialItemFormValues!}
            onSubmit={handleSubmit}
            pending={updateItemMutation.isPending}
            apiError={apiError}
            onClearApiError={() => setApiError(undefined)}
            imageUrl={imagePreviewUrl ?? item?.image}
            onTakePhoto={openImageInput}
          />
        </DataState>
      </section>

      <ImageInputManager
        flowState={flowState}
        onClose={close}
        onCapture={handleCapture}
        onUpload={handleUpload}
        onChooseCamera={chooseCamera}
        onChooseUpload={chooseUpload}
        onSwitchToUpload={switchToUpload}
        onSwitchToCamera={switchToCamera}
      />
    </>
  );
}
