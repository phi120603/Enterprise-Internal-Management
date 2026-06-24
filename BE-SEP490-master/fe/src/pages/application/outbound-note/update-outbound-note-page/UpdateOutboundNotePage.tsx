import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { OutboundNoteForm } from "@/features/application/components/outbound-note";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useOutboundNoteUpdateContext } from "@/features/application/hooks/outbound-note";
import { useUpdateOutboundNoteMutation } from "@/features/application/hooks/mutation/outbound-note";
import {
  mapOutboundNoteDetailDomainToFormData,
  type OutboundNoteFormData,
} from "@/features/application/entities/outbound-note";
import {
  mapOutboundNoteDetailError,
  mapUpdateOutboundNoteError,
} from "@/features/application/utils/map-error/mapOutboundNoteError";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UpdateOutboundNotePage.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;

export function UpdateOutboundNotePage() {
  const { id } = useParams<{ id: string }>();
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();

  const {
    response: updateContext,
    loading: updateContextLoading,
    error: updateContextError,
  } = useOutboundNoteUpdateContext({ id: id ?? "" });

  const initialValues = useMemo(
    () =>
      updateContext?.outboundNote
        ? mapOutboundNoteDetailDomainToFormData(updateContext.outboundNote)
        : undefined,
    [updateContext],
  );

  const updateMutation = useUpdateOutboundNoteMutation();

  const handleSubmit = async (data: OutboundNoteFormData) => {
    if (!id) return;

    setApiError(undefined);

    try {
      await updateMutation.mutateAsync({ id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ path: ROUTES.application.outboundNoteDetail.to(id) });
    } catch (err) {
      setApiError(mapUpdateOutboundNoteError(err));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.application.outboundNotes.path}
        backText={MESSAGES.navigation.backToList.outboundNote}
        message={translateKey(OBN.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(OBN.pages.update)}
          backText={MESSAGES.navigation.backToList.outboundNote}
          backHref={ROUTES.application.outboundNoteDetail.to(id)}
        />
      </div>

      <DataState
        loading={updateContextLoading}
        error={!!updateContextError}
        errorMessage={
          updateContextError
            ? mapOutboundNoteDetailError(updateContextError)
            : undefined
        }
        isEmpty={!updateContext || !initialValues}
        emptyMessage={translateKey(OBN.errors.notFound)}
      >
        <OutboundNoteForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues!}
          onSubmit={handleSubmit}
          pending={updateMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          hardGrns={
            updateContext?.hardGrn
              ? [
                  {
                    id: updateContext.hardGrn.id,
                    title: updateContext.hardGrn.title,
                    status: updateContext.hardGrn.application.status,
                  },
                ]
              : []
          }
          qcs={
            updateContext?.qc
              ? [
                  {
                    id: updateContext.qc.id,
                    title: updateContext.qc.title,
                    status: updateContext.qc.application.status,
                  },
                ]
              : []
          }
          products={updateContext?.products ?? []}
          sampleProducts={updateContext?.sampleProducts ?? []}
          materials={updateContext?.materials ?? []}
          sampleMaterials={updateContext?.sampleMaterials ?? []}
          contextLoading={updateContextLoading}
          sketchFabricDetailState={{
            from: "outbound-note-update",
            returnPath: ROUTES.application.updateOutboundNote.to(id),
            returnText: MESSAGES.navigation.backToDetail.outboundNote,
          }}
        />
      </DataState>
    </section>
  );
}
