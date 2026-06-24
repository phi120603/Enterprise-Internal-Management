import { DraftForm } from "@/features/rd/components/draft";
import { useCreateDraftMutation } from "@/features/rd/hooks/mutation/draft";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  DEFAULT_DRAFT_FORM,
  type DraftFormData,
  mapDraftDomainToForm,
} from "@/entities/draft";
import styles from "./CreateDraftPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useEffect, useMemo, useState } from "react";
import {
  mapCreateDraftError,
  buildDraftCollectionSelectOptions,
} from "@/features/rd/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  useDraftCreateContext,
  useDraftDetail,
} from "@/features/rd/hooks/draft";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useNavigationBlocker, useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";

const RD = LOCALE_KEYS.rd;

type DraftRedirectState =
  | { from: "collection"; collectionId: string }
  | { from: "draft"; draftId: string }
  | { from: "proposal"; proposalId: string }
  | undefined;

export function CreateDraftPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const copyFromId = searchParams.get("copyFrom") ?? "";
  const fromState = location.state as {
    from?: string;
    collectionId?: string;
    draftId?: string;
    proposalId?: string;
  } | null;
  const fromCollection =
    fromState?.from === "collection" && !!fromState?.collectionId;
  const fromDraft = fromState?.from === "draft" && !!fromState?.draftId;
  const fromProposal =
    fromState?.from === "proposal" && !!fromState?.proposalId;
  const preselectedCollectionId = fromCollection
    ? (fromState?.collectionId ?? "")
    : "";
  const [apiError, setApiError] = useState<string | undefined>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState<{
    id: string;
    state: DraftRedirectState;
  } | null>(null);
  const createDraftMutation = useCreateDraftMutation();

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

    navigate(ROUTES.rd.draftDetail.to(redirectTarget.id), {
      state: redirectTarget.state,
    });
  }, [navigate, redirectTarget]);

  const {
    response: collectionResponse,
    loading: loadingCollections,
    error: errorCollections,
  } = useDraftCreateContext();
  const collections = collectionResponse?.collections ?? [];
  const baseCollectionOptions = useMemo(
    () =>
      buildDraftCollectionSelectOptions(errorCollections ? [] : collections),
    [collections, errorCollections],
  );

  const resolvedPreselectedCollectionId = useMemo(() => {
    if (!preselectedCollectionId) return "";

    const matchedOption = baseCollectionOptions.find(
      (opt) =>
        String(opt.value).toLowerCase() ===
        String(preselectedCollectionId).toLowerCase(),
    );

    return matchedOption?.value ?? "";
  }, [baseCollectionOptions, preselectedCollectionId]);

  const collectionOptions = baseCollectionOptions;

  const { response: copySourceResponse } = useDraftDetail({ id: copyFromId });
  const copySource = copySourceResponse?.draft ?? null;

  const initialValues = useMemo(() => {
    if (copyFromId && copySource) {
      const copySourceValues = mapDraftDomainToForm(copySource);
      const matchedOption = baseCollectionOptions.find(
        (opt) =>
          String(opt.value).toLowerCase() ===
          String(copySourceValues.collectionId).toLowerCase(),
      );

      return {
        ...copySourceValues,
        collectionId: matchedOption?.value ?? "",
      };
    }

    if (resolvedPreselectedCollectionId) {
      return {
        ...DEFAULT_DRAFT_FORM,
        collectionId: resolvedPreselectedCollectionId,
      };
    }

    return undefined;
  }, [
    baseCollectionOptions,
    copyFromId,
    copySource,
    resolvedPreselectedCollectionId,
  ]);

  const handleSubmit = async (data: DraftFormData) => {
    setApiError(undefined);

    try {
      const newDraft = await createDraftMutation.mutateAsync({
        data,
        file: imageFile,
      });

      clearFormData(LOCAL_STORAGE_KEYS.DRAFT_FORM);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      setIsFormDirty(false);
      setRedirectTarget({
        id: newDraft.id,
        state: fromCollection
          ? { from: "collection", collectionId: fromState!.collectionId! }
          : fromDraft
            ? { from: "draft", draftId: fromState!.draftId! }
            : fromProposal
              ? { from: "proposal", proposalId: fromState!.proposalId! }
              : undefined,
      });
    } catch (err) {
      const message = mapCreateDraftError(err);
      setApiError(message);
    }
  };

  return (
    <>
      <section className={styles.pageContent}>
        <div className={styles.header}>
          <PageTitle
            title={translateKey(RD.draft.pages.create)}
            backText={
              fromCollection
                ? MESSAGES.navigation.backToDetail.collection
                : fromDraft
                  ? MESSAGES.navigation.backToDetail.draft
                  : fromProposal
                    ? MESSAGES.navigation.backToDetail.proposal
                    : MESSAGES.navigation.backToList.draft
            }
            backHref={
              fromCollection
                ? ROUTES.rd.collectionDetail.to(fromState!.collectionId!)
                : fromDraft
                  ? ROUTES.rd.draftDetail.to(fromState!.draftId!)
                  : fromProposal
                    ? `${ROUTES.application.proposalDetail.to(fromState!.proposalId!)}?lookupBy=proposalId`
                    : ROUTES.rd.drafts.path
            }
          />
        </div>

        <DraftForm
          mode={DATA_FORM_MODES.create}
          onSubmit={handleSubmit}
          pending={createDraftMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          collectionOptions={collectionOptions}
          loadingCollections={loadingCollections}
          onDirtyChange={setIsFormDirty}
          initialValues={initialValues}
          imageUrl={imagePreviewUrl}
          onTakePhoto={openImageInput}
        />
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
