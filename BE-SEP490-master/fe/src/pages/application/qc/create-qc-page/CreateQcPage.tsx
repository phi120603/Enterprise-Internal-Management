import { useState } from "react";
import { QcForm } from "@/features/application/components/qc";
import { DataState } from "@/components/states/DataState";
import { useCreateQcMutation } from "@/features/application/hooks/mutation/qc";
import { useQcCreateContext } from "@/features/application/hooks/qc";
import { mapCreateQcError } from "@/features/application/utils/map-error/mapQcError";
import { type QcFormData } from "@/features/application/entities/qc";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import styles from "./CreateQcPage.module.css";

const QC = LOCALE_KEYS.application.qc;

export function CreateQcPage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createMutation = useCreateQcMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useQcCreateContext();

  const handleSubmit = async (data: QcFormData) => {
    setApiError(undefined);

    try {
      const newQc = await createMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.QC_FORM);
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.application.qcDetail.to(newQc.id) });
    } catch (err) {
      setApiError(mapCreateQcError(err));
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(QC.pages.create)}
          backText={MESSAGES.navigation.backToList.qc}
          backHref={ROUTES.application.qcs.path}
        />
      </div>

      <DataState loading={createContextLoading} error={!!createContextError}>
        <QcForm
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
