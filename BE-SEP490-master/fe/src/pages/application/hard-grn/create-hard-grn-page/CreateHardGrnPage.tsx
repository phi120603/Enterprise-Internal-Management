import { useState } from "react";
import { HardGrnForm } from "@/features/application/components/hard-grn";
import { DataState } from "@/components/states/DataState";
import { useHardGrnCreateContext } from "@/features/application/hooks/hard-grn";
import { useCreateHardGrnMutation } from "@/features/application/hooks/mutation/hard-grn";
import { mapCreateHardGrnError } from "@/features/application/utils/map-error/mapHardGrnError";
import { type HardGrnFormData } from "@/features/application/entities/hard-grn";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import styles from "./CreateHardGrnPage.module.css";

const QC = LOCALE_KEYS.application.hardGrn;

export function CreateHardGrnPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createMutation = useCreateHardGrnMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useHardGrnCreateContext();

  const handleSubmit = async (data: HardGrnFormData) => {
    setApiError(undefined);

    try {
      const newHardGrn = await createMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.HARD_GRN_FORM);
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.application.hardGrnDetail.to(newHardGrn.id),
      });
    } catch (err) {
      setApiError(mapCreateHardGrnError(err));
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(QC.pages.create)}
          backText={MESSAGES.navigation.backToList.hardGrn}
          backHref={ROUTES.application.hardGrns.path}
        />
      </div>

      <DataState loading={createContextLoading} error={!!createContextError}>
        <HardGrnForm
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
