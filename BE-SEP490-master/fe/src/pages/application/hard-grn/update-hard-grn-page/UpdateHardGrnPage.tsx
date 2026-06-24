import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { HardGrnForm } from "@/features/application/components/hard-grn";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useHardGrnUpdateContext } from "@/features/application/hooks/hard-grn";
import { useUpdateHardGrnMutation } from "@/features/application/hooks/mutation/hard-grn";
import {
  mapHardGrnDetailDomainToFormData,
  type HardGrnFormData,
} from "@/features/application/entities/hard-grn";
import {
  mapHardGrnDetailError,
  mapUpdateHardGrnError,
} from "@/features/application/utils/map-error/mapHardGrnError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateHardGrnPage.module.css";

const HARD_GRN = LOCALE_KEYS.application.hardGrn;

export function UpdateHardGrnPage() {
  const { id } = useParams<{ id: string }>();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const {
    response: updateContext,
    loading: updateContextLoading,
    error: updateContextError,
  } = useHardGrnUpdateContext({ id: id ?? "" });

  const initialValues = useMemo(
    () =>
      updateContext?.hardGrn
        ? mapHardGrnDetailDomainToFormData(updateContext.hardGrn)
        : undefined,
    [updateContext],
  );

  const updateMutation = useUpdateHardGrnMutation();

  const handleSubmit = async (data: HardGrnFormData) => {
    if (!id) return;

    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({ id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.application.hardGrnDetail.to(id) });
    } catch (err) {
      setApiError(mapUpdateHardGrnError(err));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.application.hardGrns.path}
        backText={MESSAGES.navigation.backToList.hardGrn}
        message={translateKey(HARD_GRN.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(HARD_GRN.pages.update)}
          backText={MESSAGES.navigation.backToList.hardGrn}
          backHref={ROUTES.application.hardGrnDetail.to(id)}
        />
      </div>

      <DataState
        loading={updateContextLoading}
        error={!!updateContextError}
        errorMessage={
          updateContextError
            ? mapHardGrnDetailError(updateContextError)
            : undefined
        }
        isEmpty={!updateContext || !initialValues}
        emptyMessage={translateKey(HARD_GRN.errors.notFound)}
      >
        <HardGrnForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues!}
          onSubmit={handleSubmit}
          pending={updateMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          softGrns={
            updateContext?.hardGrn
              ? [
                  {
                    id: updateContext.hardGrn.qc.softGrn.id,
                    title: updateContext.hardGrn.qc.softGrn.title,
                    status: updateContext.hardGrn.application.status,
                    qcCreated: true,
                    qcApproved: true,
                    roCreated: true,
                    hardGrnCreated: true,
                  },
                ]
              : []
          }
          contextLoading={updateContextLoading}
          initialItems={updateContext?.hardGrn?.items ?? []}
        />
      </DataState>
    </section>
  );
}
