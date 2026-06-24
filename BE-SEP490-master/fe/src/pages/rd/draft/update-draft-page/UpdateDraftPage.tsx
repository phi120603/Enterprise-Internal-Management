import { DraftForm } from "@/features/rd/components/draft";
import { useUpdateDraftMutation } from "@/features/rd/hooks/mutation/draft";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { mapDraftDomainToForm, type DraftFormData } from "@/entities/draft";
import styles from "./UpdateDraftPage.module.css";
import { useDraftUpdateContext } from "@/features/rd/hooks/draft";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { mapUpdateDraftError, mapDraftDetailError } from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useEffect, useMemo, useState } from "react";
import { DATA_FORM_MODES } from "@/types";
import { useNavigationBlocker, useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";

const RD = LOCALE_KEYS.rd;

export function UpdateDraftPage() {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    collectionId?: string;
    proposalId?: string;
  } | null;
  const routeCollectionId = locationState?.collectionId ?? "";
  const fromCollection =
    locationState?.from === "collection" && !!locationState?.collectionId;
  const fromProposal =
    locationState?.from === "proposal" && !!locationState?.proposalId;
  const {
    response: draft,
    loading,
    error,
  } = useDraftUpdateContext({ id: id ?? "" });
  const [apiError, setApiError] = useState<string | undefined>();
  const errorMessage = error ? mapDraftDetailError(error) : undefined;

  const initialDraftFormValues = useMemo(
    () => (draft ? mapDraftDomainToForm(draft) : undefined),
    [draft],
  );

  const collectionOptions = useMemo(
    () =>
      draft ? [{ value: draft.collectionId, label: draft.collection }] : [],
    [draft],
  );

  const updateDraftMutation = useUpdateDraftMutation();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState<{
    path: string;
    state?: { collectionId: string; from: "collection" };
  } | null>(null);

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

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.rd.drafts.path}
        backText={MESSAGES.navigation.backToList.draft}
        message={translateKey(RD.draft.errors.invalidId)}
      />
    );
  }

  const handleSubmit = async (data: DraftFormData) => {
    setApiError(undefined);

    try {
      const result = await updateDraftMutation.mutateAsync({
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
          path: ROUTES.rd.draftDetail.path.replace(":id", result.id),
          state:
            fromCollection && routeCollectionId
              ? { collectionId: routeCollectionId, from: "collection" }
              : undefined,
        });
      }
    } catch (err) {
      const message = mapUpdateDraftError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(RD.draft.pages.update)}
          backText={
            fromProposal
              ? MESSAGES.navigation.backToDetail.proposal
              : MESSAGES.navigation.backToDetail.draft
          }
          backHref={
            fromProposal
              ? `${ROUTES.application.proposalDetail.to(locationState!.proposalId!)}?lookupBy=proposalId`
              : ROUTES.rd.draftDetail.path.replace(":id", id)
          }
        />
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!draft}
        emptyMessage={translateKey(RD.draft.errors.notFound)}
      >
        <DraftForm
          mode={DATA_FORM_MODES.update}
          initialValues={initialDraftFormValues!}
          onSubmit={handleSubmit}
          pending={updateDraftMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          collectionOptions={collectionOptions}
          loadingCollections={false}
          onDirtyChange={setIsFormDirty}
          imageUrl={imagePreviewUrl ?? draft?.imageUrl ?? undefined}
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
