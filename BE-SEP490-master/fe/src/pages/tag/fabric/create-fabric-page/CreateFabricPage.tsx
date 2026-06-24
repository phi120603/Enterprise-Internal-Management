import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { FabricForm } from "@/features/tag/components/fabric/fabric-form/FabricForm";
import { type FabricFormData } from "@/features/tag/entities/fabric";
import { useCreateFabricMutation } from "@/features/tag/hooks/mutation/fabric";
import { useFabricCreateContext } from "@/features/tag/hooks/fabric";
import { mapCreateFabricError } from "@/features/tag/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import styles from "./CreateFabricPage.module.css";

const TAG = LOCALE_KEYS.tag;

export function CreateFabricPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | undefined>();
  useFabricCreateContext();
  const createFabricMutation = useCreateFabricMutation();

  const handleSubmit = async (data: FabricFormData) => {
    setApiError(undefined);

    try {
      const newFabric = await createFabricMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.FABRIC_FORM);
      navigate(ROUTES.fabricCategory.fabricDetail.to(newFabric.id));
    } catch (err) {
      const message = mapCreateFabricError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(TAG.fabric.pages.create)}
          backText={MESSAGES.navigation.backToList.fabric}
          backHref={ROUTES.fabricCategory.fabrics.path}
        />
      </div>

      <FabricForm
        mode={DATA_FORM_MODES.create}
        onSubmit={handleSubmit}
        pending={createFabricMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
      />
    </section>
  );
}
