import { useState } from "react";
import { OutboundNoteForm } from "@/features/application/components/outbound-note";
import { useCreateOutboundNoteMutation } from "@/features/application/hooks/mutation/outbound-note";
import { mapCreateOutboundNoteError } from "@/features/application/utils/map-error/mapOutboundNoteError";
import { type OutboundNoteFormData } from "@/features/application/entities/outbound-note";
import { DataState } from "@/components/states/DataState";
import { useOutboundNoteCreateContext } from "@/features/application/hooks/outbound-note";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { DATA_FORM_MODES } from "@/types";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import styles from "./CreateOutboundNotePage.module.css";

const OBN = LOCALE_KEYS.application.outboundNote;

export function CreateOutboundNotePage() {
  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createMutation = useCreateOutboundNoteMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useOutboundNoteCreateContext();

  const handleSubmit = async (data: OutboundNoteFormData) => {
    setApiError(undefined);

    try {
      const newOutboundNote = await createMutation.mutateAsync(data);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.OUTBOUND_NOTE_FORM);
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.application.outboundNoteDetail.to(newOutboundNote.id),
      });
    } catch (err) {
      setApiError(mapCreateOutboundNoteError(err));
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(OBN.pages.create)}
          backText={MESSAGES.navigation.backToList.outboundNote}
          backHref={ROUTES.application.outboundNotes.path}
        />
      </div>

      <DataState loading={createContextLoading} error={!!createContextError}>
        <OutboundNoteForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          hardGrns={createContext?.hardGrns ?? []}
          qcs={createContext?.qcs ?? []}
          products={createContext?.products ?? []}
          sampleProducts={createContext?.sampleProducts ?? []}
          materials={createContext?.materials ?? []}
          sampleMaterials={createContext?.sampleMaterials ?? []}
          contextLoading={createContextLoading}
          sketchFabricDetailState={{
            from: "outbound-note-create",
            returnPath: ROUTES.application.createOutboundNote.path,
            returnText: MESSAGES.navigation.backToList.outboundNote,
          }}
        />
      </DataState>
    </section>
  );
}
