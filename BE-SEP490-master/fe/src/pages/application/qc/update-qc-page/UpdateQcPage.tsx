import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { QcForm } from "@/features/application/components/qc";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useQcUpdateContext } from "@/features/application/hooks/qc";
import { useUpdateQcMutation } from "@/features/application/hooks/mutation/qc";
import {
  mapQcDetailDomainToFormData,
  type QcFormData,
} from "@/features/application/entities/qc";
import {
  mapQcDetailError,
  mapUpdateQcError,
} from "@/features/application/utils/map-error/mapQcError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateQcPage.module.css";

const QC = LOCALE_KEYS.application.qc;

export function UpdateQcPage() {
  const { id } = useParams<{ id: string }>();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const {
    response: updateContext,
    loading: updateContextLoading,
    error: updateContextError,
  } = useQcUpdateContext({ id: id ?? "" });

  const initialValues = useMemo(
    () =>
      updateContext?.qc
        ? mapQcDetailDomainToFormData(updateContext.qc)
        : undefined,
    [updateContext],
  );

  const updateMutation = useUpdateQcMutation();

  const handleSubmit = async (data: QcFormData) => {
    if (!id) return;

    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({ id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.application.qcDetail.to(id) });
    } catch (err) {
      setApiError(mapUpdateQcError(err));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.application.qcs.path}
        backText={MESSAGES.navigation.backToList.qc}
        message={translateKey(QC.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(QC.pages.update)}
          backText={MESSAGES.navigation.backToList.qc}
          backHref={ROUTES.application.qcDetail.to(id)}
        />
      </div>

      <DataState
        loading={updateContextLoading}
        error={!!updateContextError}
        errorMessage={
          updateContextError ? mapQcDetailError(updateContextError) : undefined
        }
        isEmpty={!updateContext || !initialValues}
        emptyMessage={translateKey(QC.errors.notFound)}
      >
        <QcForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues!}
          onSubmit={handleSubmit}
          pending={updateMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          softGrns={
            updateContext?.qc
              ? [
                  {
                    id: updateContext.qc.softGrn.id,
                    title: updateContext.qc.softGrn.title,
                    status: updateContext.qc.application.status,
                    qcCreated: true,
                    qcApproved: false,
                    roCreated: false,
                    hardGrnCreated: false,
                  },
                ]
              : []
          }
          contextLoading={updateContextLoading}
        />
      </DataState>
    </section>
  );
}
