import { SketchForm } from "@/features/rd/components/sketch";
import { useUpdateSketchMutation } from "@/features/rd/hooks/mutation/sketch";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { mapSketchDomainToForm, type SketchFormData } from "@/entities/sketch";
import styles from "./UpdateSketchPage.module.css";
import { useSketchUpdateContext } from "@/features/rd/hooks/sketch";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import {
  mapUpdateSketchError,
  mapSketchDetailError,
} from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useEffect, useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigationBlocker, useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";

const RD = LOCALE_KEYS.rd;

export function UpdateSketchPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    draftId?: string;
    proposalId?: string;
  } | null;
  const fromDraft = locationState?.from === "draft" && !!locationState?.draftId;
  const fromProposal =
    locationState?.from === "proposal" && !!locationState?.proposalId;
  const fromDraftId = fromDraft ? (locationState?.draftId ?? "") : "";
  const detailHref = ROUTES.rd.sketchDetail.path.replace(":id", id ?? "");
  const backHref = detailHref;
  const backText = MESSAGES.navigation.backToDetail.sketch;

  const {
    response: contextResponse,
    loading,
    error,
  } = useSketchUpdateContext({ id: id ?? "" });
  const sketch = contextResponse?.sketch ?? null;

  const [apiError, setApiError] = useState<string | undefined>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState<{
    path: string;
    state?: { from: "draft"; draftId: string };
  } | null>(null);
  const updateSketchMutation = useUpdateSketchMutation();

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

  useNavigationBlocker({
    when: () => (isFormDirty || hasNewImage) && !redirectTarget,
  });

  useEffect(() => {
    if (!redirectTarget) return;

    navigate(redirectTarget.path, {
      state: redirectTarget.state,
    });
  }, [navigate, redirectTarget]);

  const normalizedFabrics = error ? [] : (contextResponse?.fabrics ?? []);
  const draftOptions = useMemo(
    () => (sketch ? [{ value: sketch.draftId, label: sketch.draftName }] : []),
    [sketch],
  );
  const fabricOptions = useMemo(
    () =>
      normalizedFabrics.map((fabric) => ({
        value: fabric.id,
        label: fabric.name,
      })),
    [normalizedFabrics],
  );
  const initialValues = useMemo(() => {
    if (!sketch) return undefined;

    return {
      ...mapSketchDomainToForm(sketch),
    };
  }, [sketch]);

  const handleSubmit = async (data: SketchFormData) => {
    setApiError(undefined);

    try {
      const result = await updateSketchMutation.mutateAsync({
        id: id!,
        data,
        file: imageFile,
      });

      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      setIsFormDirty(false);
      if (fromProposal) {
        setRedirectTarget({
          path: `${ROUTES.application.proposalDetail.to(locationState!.proposalId!)}?lookupBy=proposalId`,
        });
      } else {
        setRedirectTarget({
          path: ROUTES.rd.sketchDetail.path.replace(":id", result.id),
          state: fromDraft
            ? { from: "draft", draftId: fromDraftId }
            : undefined,
        });
      }
    } catch (err) {
      const message = mapUpdateSketchError(err);
      setApiError(message);
    }
  };

  const errorMessage = error ? mapSketchDetailError(error) : undefined;

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.rd.sketches.path}
        backText={MESSAGES.navigation.backToList.sketch}
        message={translateKey(RD.sketch.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(RD.sketch.pages.update)}
          backText={
            fromProposal
              ? MESSAGES.navigation.backToDetail.proposal
              : fromDraft
                ? MESSAGES.navigation.backToDetail.draft
                : backText
          }
          backHref={
            fromProposal
              ? `${ROUTES.application.proposalDetail.to(locationState!.proposalId!)}?lookupBy=proposalId`
              : fromDraft
                ? ROUTES.rd.sketchDetail.path.replace(":id", id ?? "")
                : backHref
          }
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!sketch || !initialValues}
        emptyMessage={translateKey(RD.sketch.errors.notFound)}
      >
        <SketchForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          pending={updateSketchMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          onDirtyChange={setIsFormDirty}
          draftOptions={draftOptions}
          fabricOptions={fabricOptions}
          loadingFabrics={loading}
          loadingDrafts={false}
          shouldValidateDraftValue={false}
          imageUrl={imagePreviewUrl ?? sketch?.imageUrl ?? undefined}
          onTakePhoto={openImageInput}
        />
      </DataState>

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
    </section>
  );
}
