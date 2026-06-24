import { SketchForm } from "@/features/rd/components/sketch";
import { useCreateSketchMutation } from "@/features/rd/hooks/mutation/sketch";
import { useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  DEFAULT_SKETCH_FORM,
  mapSketchDomainToForm,
  type SketchFormData,
} from "@/entities/sketch";
import styles from "./CreateSketchPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useEffect, useMemo, useState } from "react";
import { mapCreateSketchError } from "@/features/rd/utils";
import { DATA_FORM_MODES } from "@/types";
import {
  useSketchCreateContext,
  useSketchDetail,
} from "@/features/rd/hooks/sketch";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigationBlocker, useImageInputFlow } from "@/hooks/ui";
import { ImageInputManager } from "@/components/composite/image-input-manager";

const RD = LOCALE_KEYS.rd;

type SketchRedirectState =
  | { from: "draft"; draftId: string }
  | { from: "sketch"; sketchId: string }
  | { from: "proposal"; proposalId: string; draftId: string }
  | undefined;

export function CreateSketchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    draftId?: string;
    draftName?: string;
    sketchId?: string;
    proposalId?: string;
  } | null;
  const fromDraft = locationState?.from === "draft" && !!locationState?.draftId;
  const fromSketch =
    locationState?.from === "sketch" && !!locationState?.sketchId;
  const fromProposal =
    locationState?.from === "proposal" && !!locationState?.proposalId;
  const fromDraftId = fromDraft ? (locationState?.draftId ?? "") : "";
  const fromProposalDraftId = fromProposal
    ? (locationState?.draftId ?? "")
    : "";
  const copyFromId = searchParams.get("copyFrom") ?? "";

  const backHref = fromDraft
    ? ROUTES.rd.draftDetail.to(fromDraftId)
    : fromSketch
      ? ROUTES.rd.sketchDetail.to(locationState!.sketchId!)
      : fromProposal
        ? `${ROUTES.application.proposalDetail.to(locationState!.proposalId!)}?lookupBy=proposalId`
        : ROUTES.rd.sketches.path;
  const backText = fromDraft
    ? MESSAGES.navigation.backToDetail.draft
    : fromSketch
      ? MESSAGES.navigation.backToDetail.sketch
      : fromProposal
        ? MESSAGES.navigation.backToDetail.proposal
        : MESSAGES.navigation.backToList.sketch;
  const [apiError, setApiError] = useState<string | undefined>();
  const [isFormDirty, setIsFormDirty] = useState(false);
  const [redirectTarget, setRedirectTarget] = useState<{
    path: string;
    state: SketchRedirectState;
  } | null>(null);
  const createSketchMutation = useCreateSketchMutation();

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

  const {
    response: contextResponse,
    loading,
    error,
  } = useSketchCreateContext();
  const preselectedDraftId = fromDraftId || fromProposalDraftId;
  const normalizedDrafts = error ? [] : (contextResponse?.drafts ?? []);
  const normalizedFabrics = error ? [] : (contextResponse?.fabrics ?? []);
  const canValidateDraftValue = !loading && !error;
  const baseDraftOptions = useMemo(
    () =>
      normalizedDrafts.map((draft) => ({
        value: draft.id,
        label: draft.name,
      })),
    [normalizedDrafts],
  );

  const resolvedPreselectedDraftId = useMemo(() => {
    if (!preselectedDraftId) return "";

    const matchedOption = baseDraftOptions.find(
      (opt) =>
        String(opt.value).toLowerCase() ===
        String(preselectedDraftId).toLowerCase(),
    );

    return matchedOption?.value ?? "";
  }, [baseDraftOptions, preselectedDraftId]);

  const draftOptions = baseDraftOptions;
  const fabricOptions = useMemo(
    () =>
      normalizedFabrics.map((fabric) => ({
        value: fabric.id,
        label: fabric.name,
      })),
    [normalizedFabrics],
  );

  const { response: copySourceResponse } = useSketchDetail({ id: copyFromId });
  const copySource = copySourceResponse?.sketch ?? null;

  const initialValues = useMemo(() => {
    if (copyFromId && copySource) {
      const matchedOption = baseDraftOptions.find(
        (opt) =>
          String(opt.value).toLowerCase() ===
          String(copySource.draftId).toLowerCase(),
      );

      return {
        ...mapSketchDomainToForm(copySource),
        draftId: matchedOption?.value ?? "",
      };
    }

    if (resolvedPreselectedDraftId) {
      return {
        ...DEFAULT_SKETCH_FORM,
        draftId: resolvedPreselectedDraftId,
      };
    }

    return undefined;
  }, [baseDraftOptions, copyFromId, copySource, resolvedPreselectedDraftId]);

  const handleSubmit = async (data: SketchFormData) => {
    setApiError(undefined);

    try {
      const newSketch = await createSketchMutation.mutateAsync({
        data,
        file: imageFile,
      });

      clearFormData(LOCAL_STORAGE_KEYS.SKETCH_FORM);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      setIsFormDirty(false);
      setRedirectTarget({
        path: ROUTES.rd.sketchDetail.to(newSketch.id),
        state: fromDraft
          ? { from: "draft", draftId: fromDraftId }
          : fromSketch
            ? { from: "sketch", sketchId: locationState!.sketchId! }
            : fromProposal
              ? {
                  from: "proposal",
                  proposalId: locationState!.proposalId!,
                  draftId: fromProposalDraftId,
                }
              : undefined,
      });
    } catch (err) {
      const message = mapCreateSketchError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(RD.sketch.pages.create)}
          backText={backText}
          backHref={backHref}
        />
      </div>

      <SketchForm
        mode={DATA_FORM_MODES.create}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={createSketchMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={setIsFormDirty}
        draftOptions={draftOptions}
        fabricOptions={fabricOptions}
        loadingFabrics={loading}
        loadingDrafts={loading}
        shouldValidateDraftValue={canValidateDraftValue}
        imageUrl={imagePreviewUrl}
        onTakePhoto={openImageInput}
      />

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
