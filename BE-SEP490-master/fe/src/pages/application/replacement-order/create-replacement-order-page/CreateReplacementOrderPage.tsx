import { useState } from "react";
import { ReplacementOrderForm } from "@/features/application/components/replacement-order";
import { DataState } from "@/components/states/DataState";
import { useReplacementOrderCreateContext } from "@/features/application/hooks/replacement-order";
import { useCreateReplacementOrderMutation } from "@/features/application/hooks/mutation/replacement-order";
import { mapCreateReplacementOrderError } from "@/features/application/utils/map-error/mapReplacementOrderError";
import { type ReplacementOrderFormData } from "@/features/application/entities/replacement-order";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import styles from "./CreateReplacementOrderPage.module.css";

const QC = LOCALE_KEYS.application.replacementOrder;

export function CreateReplacementOrderPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createMutation = useCreateReplacementOrderMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useReplacementOrderCreateContext();

  const handleSubmit = async (data: ReplacementOrderFormData) => {
    setApiError(undefined);

    try {
      const newReplacementOrder = await createMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.REPLACEMENT_ORDER_FORM);
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.application.replacementOrderDetail.to(
          newReplacementOrder.id,
        ),
      });
    } catch (err) {
      setApiError(mapCreateReplacementOrderError(err));
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(QC.pages.create)}
          backText={MESSAGES.navigation.backToList.replacementOrder}
          backHref={ROUTES.application.replacementOrders.path}
        />
      </div>

      <DataState loading={createContextLoading} error={!!createContextError}>
        <ReplacementOrderForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          softGrns={createContext?.softGrns ?? []}
          contextLoading={createContextLoading}
        />
      </DataState>
    </section>
  );
}
