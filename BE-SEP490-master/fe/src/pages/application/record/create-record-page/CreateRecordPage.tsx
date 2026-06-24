import { RecordForm } from "@/features/application/components/record";
import {
  useCreateRecordMutation,
  useRecordCreateContext,
} from "@/features/application/hooks/record";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { type RecordFormData } from "@/features/application/entities/record";
import styles from "./CreateRecordPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useEffect, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { mapCreateRecordError } from "@/features/application/utils";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigationBlocker, useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";
import { DataState } from "@/components/states/DataState";

const RECORD = LOCALE_KEYS.application.record;

export function CreateRecordPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | undefined>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState<{ id: string } | null>(
    null,
  );
  const {
    imageFile,
    imagePreviewUrl,
    hasNewImage,
    flowState,
    openImageInput,
    handleCapture,
    handleUpload,
    chooseCamera,
    chooseUpload,
    switchToCamera,
    switchToUpload,
    close: closeImageInput,
  } = useImageInputFlow();
  const createRecordMutation = useCreateRecordMutation();
  const {
    response: createContext,
    loading: createContextLoading,
    error: createContextError,
  } = useRecordCreateContext();

  useNavigationBlocker({
    when: () => (isFormDirty || hasNewImage) && !redirectTarget,
  });

  useEffect(() => {
    if (!redirectTarget) return;

    navigate(ROUTES.application.recordDetail.to(redirectTarget.id));
  }, [navigate, redirectTarget]);

  const handleSubmit = async (data: RecordFormData) => {
    setApiError(undefined);

    try {
      const newRecord = await createRecordMutation.mutateAsync({
        data,
        file: imageFile,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      setIsFormDirty(false);
      setRedirectTarget({ id: newRecord.id });
    } catch (err) {
      const message = mapCreateRecordError(err);
      setApiError(message);
    }
  };

  return (
    <>
      <section className={styles.pageContent}>
        <div className={styles.header}>
          <PageTitle
            title={translateKey(RECORD.pages.create)}
            backText={MESSAGES.navigation.backToOverview}
            backHref={ROUTES.application.records.path}
          />
        </div>

        <DataState loading={createContextLoading} error={!!createContextError}>
          <RecordForm
            mode={DATA_FORM_MODES.create}
            onSubmit={handleSubmit}
            pending={createRecordMutation.isPending}
            apiError={apiError}
            onClearApiError={() => setApiError(undefined)}
            sketches={createContext?.sketches ?? []}
            sketchesLoading={createContextLoading}
            subcontractorVendors={createContext?.subcontractorVendors ?? []}
            supplierVendors={createContext?.supplierVendors ?? []}
            vendorsLoading={createContextLoading}
            materialOutboundNotes={createContext?.materialOutboundNotes ?? []}
            testMaterialOutboundNotes={
              createContext?.testMaterialOutboundNotes ?? []
            }
            canCreateForRawMaterial={
              createContext?.canCreateForRawMaterial ?? true
            }
            canCreateForFinishedProduct={
              createContext?.canCreateForFinishedProduct ?? true
            }
            imageUrl={imagePreviewUrl}
            onTakePhoto={openImageInput}
            onDirtyChange={setIsFormDirty}
            sketchFabricDetailState={{
              from: "record-create",
              returnPath: ROUTES.application.createRecord.path,
              returnText: MESSAGES.navigation.backToCreate.record,
            }}
          />
        </DataState>
      </section>

      <ImageInputManager
        flowState={flowState}
        onClose={closeImageInput}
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
