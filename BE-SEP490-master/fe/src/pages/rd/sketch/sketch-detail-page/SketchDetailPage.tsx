import { Navigate, useLocation, useParams } from "react-router-dom";
import { useSketchDetail } from "@/features/rd/hooks/sketch";
import { SketchDetail } from "@/features/rd/components/sketch";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { CopyDataButton } from "@/components/composite/buttons/copy-data-button/CopyDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./SketchDetailPage.module.css";
import { mapSketchDetailError } from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapSketchDetailDomainToUi } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useDetailSubListCardView } from "@/hooks/ui";

const RD = LOCALE_KEYS.rd;

export function SketchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    draftId?: string;
    proposalId?: string;
    fabricId?: string;
  } | null;
  const fromDraft = locationState?.from === "draft" && !!locationState?.draftId;
  const fromProposal =
    locationState?.from === "proposal" && !!locationState?.proposalId;
  const fromFabric =
    locationState?.from === "fabric" && !!locationState?.fabricId;
  const fromHome = locationState?.from === "home";
  const fromDraftId = fromDraft ? (locationState?.draftId ?? "") : "";
  const fromFabricId = fromFabric ? (locationState?.fabricId ?? "") : "";
  const backHref = fromDraft
    ? ROUTES.rd.draftDetail.to(fromDraftId)
    : fromProposal
      ? `${ROUTES.application.proposalDetail.to(locationState!.proposalId!)}?lookupBy=proposalId`
      : fromFabric
        ? ROUTES.fabricCategory.fabricDetail.to(fromFabricId)
        : fromHome
          ? ROUTES.home.path
          : ROUTES.rd.sketches.path;
  const backText = fromDraft
    ? MESSAGES.navigation.backToDetail.draft
    : fromProposal
      ? MESSAGES.navigation.backToDetail.proposal
      : fromFabric
        ? MESSAGES.navigation.backToDetail.fabric
        : fromHome
          ? MESSAGES.navigation.backToList.home
          : MESSAGES.navigation.backToList.sketch;

  const { response, loading, error } = useSketchDetail({ id: id ?? "" });
  const sketch = response?.sketch ?? null;
  const errorMessage = error ? mapSketchDetailError(error) : undefined;
  const sketchUi = useMemo(
    () => (sketch ? mapSketchDetailDomainToUi(sketch) : undefined),
    [sketch],
  );
  const canCreateSketch = response?.perms.canCreateSketch ?? false;
  const canViewFabricDetail = response?.perms.canViewFabricDetail ?? false;
  const canEdit = response?.perms.canUpdateSketch ?? false;
  const shouldRedirect = sketch?.redirectToProposalReview === true;
  const showIconButton = useIconButton();
  const forceCardView = useDetailSubListCardView();

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(RD.sketch.errors.invalidId)}
      />
    );
  }

  if (!loading && !error && sketch && shouldRedirect) {
    return (
      <Navigate
        to={`${ROUTES.application.proposalDetail.to(sketch.proposalId)}?lookupBy=proposalId`}
        state={{ from: "sketch" }}
        replace
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RD.sketch.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <CopyDataButton
                to={`${ROUTES.rd.createSketch.path}?copyFrom=${id}`}
                disabled={!canCreateSketch}
                state={
                  fromDraft
                    ? { from: "draft", draftId: fromDraftId }
                    : { from: "sketch", sketchId: id }
                }
              />
              <EditDataButton
                to={ROUTES.rd.updateSketch.path.replace(":id", id)}
                disabled={!canEdit}
                state={
                  fromDraft
                    ? { from: "draft", draftId: fromDraftId }
                    : undefined
                }
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <CopyDataButton
                  to={`${ROUTES.rd.createSketch.path}?copyFrom=${id}`}
                  iconOnly
                  disabled={!canCreateSketch}
                  state={
                    fromDraft
                      ? { from: "draft", draftId: fromDraftId }
                      : { from: "sketch", sketchId: id }
                  }
                />
                <EditDataButton
                  to={ROUTES.rd.updateSketch.path.replace(":id", id)}
                  disabled={!canEdit}
                  iconOnly
                  state={
                    fromDraft
                      ? { from: "draft", draftId: fromDraftId }
                      : undefined
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loading}
        error={!!error}
        errorMessage={errorMessage}
        isEmpty={!sketch}
        emptyMessage={translateKey(RD.sketch.errors.notFound)}
      >
        <SketchDetail
          sketchUi={sketchUi!}
          approvals={sketch?.approvals}
          imageUrl={sketchUi?.imageUrl}
          canViewFabricDetail={canViewFabricDetail}
          forceCardView={forceCardView}
          fabricDetailState={{ from: "sketch", sketchId: id }}
        />
      </DataState>
    </section>
  );
}
