import {
  Navigate,
  useParams,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useDraftDetail } from "@/features/rd/hooks/draft";
import { DraftDetail } from "@/features/rd/components/draft";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { CopyDataButton } from "@/components/composite/buttons/copy-data-button/CopyDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./DraftDetailPage.module.css";
import { mapDraftDetailError } from "@/features/rd/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { useMemo } from "react";
import { mapDraftDetailDomainToUi } from "@/entities/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const RD = LOCALE_KEYS.rd;

export function DraftDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const locationState = location.state as {
    from?: string;
    collectionId?: string;
    collectionName?: string;
    proposalId?: string;
  } | null;
  const from = locationState?.from;
  const collectionId = locationState?.collectionId;
  const collectionName = locationState?.collectionName;
  const proposalId = locationState?.proposalId;

  const backHref =
    from === "collection" && collectionId
      ? ROUTES.rd.collectionDetail.to(collectionId)
      : from === "proposal" && proposalId
        ? `${ROUTES.application.proposalDetail.to(proposalId)}?lookupBy=proposalId`
        : from === "home"
          ? ROUTES.home.path
          : ROUTES.rd.drafts.path;
  const backText =
    from === "collection"
      ? MESSAGES.navigation.backToDetail.collection
      : from === "proposal"
        ? MESSAGES.navigation.backToDetail.proposal
        : from === "home"
          ? MESSAGES.navigation.backToList.home
          : MESSAGES.navigation.backToList.draft;

  const navigate = useNavigate();

  function handleViewSketchDetail(sketchId: string) {
    if (!canViewSketchDetail) return;
    navigate(ROUTES.rd.sketchDetail.to(sketchId), {
      state: { from: "draft", draftId: id },
    });
  }

  const { response, loading, error } = useDraftDetail({ id: id ?? "" });
  const draft = response?.draft ?? null;
  const canUpdateDraft = response?.perms.canUpdateDraft ?? false;
  const canCreateDraft = response?.perms.canCreateDraft ?? false;
  const canViewSketchDetail = response?.perms.canViewSketchDetail ?? false;
  const canCreateTechnicalSketch =
    response?.perms.canCreateTechnicalSketch ?? false;
  const errorMessage = error ? mapDraftDetailError(error) : undefined;
  const draftUi = useMemo(
    () => (draft ? mapDraftDetailDomainToUi(draft) : undefined),
    [draft],
  );
  const canEditDraft = canUpdateDraft;
  const shouldRedirect = draft?.redirectToProposalReview === true;
  const showIconButton = useIconButton();

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(RD.draft.errors.invalidId)}
      />
    );
  }

  if (!loading && !error && draft && shouldRedirect) {
    return (
      <Navigate
        to={`${ROUTES.application.proposalDetail.to(draft.proposalId)}?lookupBy=proposalId`}
        state={{ from: "draft" }}
        replace
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(RD.draft.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <CopyDataButton
                to={`${ROUTES.rd.createDraft.path}?copyFrom=${id}`}
                disabled={!canCreateDraft}
                state={
                  collectionId
                    ? {
                        from,
                        collectionId,
                        collectionName: collectionName ?? draft?.collection,
                      }
                    : { from: "draft", draftId: id }
                }
              />
              <EditDataButton
                to={ROUTES.rd.updateDraft.path.replace(":id", id)}
                disabled={!canEditDraft}
                state={
                  collectionId
                    ? { from, collectionId }
                    : proposalId
                      ? { from: "proposal", proposalId }
                      : undefined
                }
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <CopyDataButton
                  to={`${ROUTES.rd.createDraft.path}?copyFrom=${id}`}
                  iconOnly
                  disabled={!canCreateDraft}
                  state={
                    collectionId
                      ? {
                          from,
                          collectionId,
                          collectionName: collectionName ?? draft?.collection,
                        }
                      : { from: "draft", draftId: id }
                  }
                />
                <EditDataButton
                  to={ROUTES.rd.updateDraft.path.replace(":id", id)}
                  disabled={!canEditDraft}
                  iconOnly
                  state={
                    collectionId
                      ? { from, collectionId }
                      : proposalId
                        ? { from: "proposal", proposalId }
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
        isEmpty={!draft}
        emptyMessage={translateKey(RD.draft.errors.notFound)}
      >
        <DraftDetail
          draftUi={draftUi!}
          approvals={draft?.approvals}
          imageUrl={draftUi?.imageUrl}
          canViewSketchDetail={canViewSketchDetail}
          canCreateTechnicalSketch={canCreateTechnicalSketch}
          onViewSketchDetail={handleViewSketchDetail}
        />
      </DataState>
    </section>
  );
}
