import { useState } from "react";
import { useLocation } from "react-router-dom";
import { SoftGrnForm } from "@/features/application/components/soft-grn";
import { DataState } from "@/components/states/DataState";
import { useCreateSoftGrnMutation } from "@/features/application/hooks/mutation/soft-grn";
import { mapCreateSoftGrnError } from "@/features/application/utils/map-error/mapSoftGrnError";
import { type SoftGrnFormData } from "@/features/application/entities/soft-grn";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { useSoftGrnCreateContext } from "@/features/application/hooks/soft-grn";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./CreateSoftGrnPage.module.css";

const GRN = LOCALE_KEYS.application.softGrn;

export function CreateSoftGrnPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const location = useLocation();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createMutation = useCreateSoftGrnMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useSoftGrnCreateContext();
  const currentPath = `${location.pathname}${location.search}`;

  const handleSubmit = async (data: SoftGrnFormData) => {
    setApiError(undefined);

    try {
      const newGrn = await createMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.application.softGrnDetail.to(newGrn.id),
      });
    } catch (err) {
      setApiError(mapCreateSoftGrnError(err));
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(GRN.pages.create)}
          backText={MESSAGES.navigation.backToList.softGrn}
          backHref={ROUTES.application.softGrns.path}
        />
      </div>

      <DataState loading={createContextLoading} error={!!createContextError}>
        <SoftGrnForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          records={createContext?.records ?? []}
          replacementOrders={createContext?.replacementOrders ?? []}
          materialWarehouses={createContext?.materialWarehouses ?? []}
          productWarehouses={createContext?.productWarehouses ?? []}
          materials={createContext?.materials ?? []}
          products={createContext?.products ?? []}
          contextLoading={createContextLoading}
          sketchFabricDetailState={{
            from: "soft-grn-create",
            returnPath: currentPath,
            returnText: MESSAGES.navigation.backToCreate.softGrn,
          }}
        />
      </DataState>
    </section>
  );
}
