import { useLocation, useParams, useSearchParams } from "react-router-dom";
import {
  useProposalDetail,
  useProposalDetailByApplicationId,
} from "@/features/application/hooks/proposal";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import styles from "./ProposalDetailPage.module.css";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { mapProposalDetailError } from "@/features/application/utils";
import { mapCreateNotificationError } from "@/features/account/utils";
import { useApplicationBackNav } from "@/features/application/hooks/application";
import {
  PROPOSAL_TYPE,
  type ProposalType,
} from "@/features/application/entities/proposal";
import { DraftProposalDetailPage } from "./draft-proposal-detail-page";
import { SketchProposalDetailPage } from "./sketch-proposal-detail-page";
import { useIconButton } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint/useBreakpoint";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { CopyDataButton } from "@/components/composite/buttons/copy-data-button/CopyDataButton";
import { NotifyAllButton } from "@/components/composite/buttons/notify-all-button";
import { useCreateAllNotificationMutation } from "@/features/account/hooks";
import { useGlobalModal } from "@/app/providers";
import { Toast, translateKeyWithParams } from "@/lib";
import { NOTIFICATION_MESSAGES } from "@/data/constants/notifications.constants";

const PRO = LOCALE_KEYS.application.proposal;
const CK = LOCALE_KEYS.common;

const PROPOSAL_TYPE_LABEL: Record<ProposalType, string> = {
  [PROPOSAL_TYPE.draft]: translateKey(PRO.labels.typeDraft),
  [PROPOSAL_TYPE.sketch]: translateKey(PRO.labels.typeSketch),
};

export function ProposalDetailPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { backHref: defaultBackHref, backText: defaultBackText } =
    useApplicationBackNav(
      ROUTES.application.proposals.path,
      MESSAGES.navigation.backToList.proposal,
    );
  const from = (location.state as { from?: string } | null)?.from;
  const backHref =
    from === "draft"
      ? ROUTES.rd.drafts.path
      : from === "sketch"
        ? ROUTES.rd.sketches.path
        : defaultBackHref;
  const backText =
    from === "draft"
      ? MESSAGES.navigation.backToList.draft
      : from === "sketch"
        ? MESSAGES.navigation.backToList.sketch
        : defaultBackText;
  const lookupBy =
    searchParams.get("lookupBy") === "proposalId"
      ? "proposalId"
      : "applicationId";

  const proposalByIdQuery = useProposalDetail({
    id: id ?? "",
    enabled: lookupBy === "proposalId",
  });
  const proposalByApplicationIdQuery = useProposalDetailByApplicationId({
    applicationId: id ?? "",
    enabled: lookupBy === "applicationId",
  });

  const activeQuery =
    lookupBy === "proposalId"
      ? proposalByIdQuery
      : proposalByApplicationIdQuery;
  const response = activeQuery.response;
  const proposal = response?.proposal ?? null;
  const draftDetail = response?.draft?.draft ?? null;
  const sketchDetail = response?.sketch?.sketch ?? null;
  const canReview = response?.perms.canReview ?? false;
  const needReview = response?.needReview ?? false;
  const currentStep = response?.currentStep;
  const loading = activeQuery.loading;
  const error = activeQuery.error;
  const errorMessage = error ? mapProposalDetailError(error) : undefined;

  const isSketchProposal = proposal?.type === PROPOSAL_TYPE.sketch;
  const isDraftProposal = proposal?.type === PROPOSAL_TYPE.draft;
  const canEditSketch = response?.sketch?.perms.canUpdateSketch ?? false;
  const canEditDraft = response?.draft?.perms.canUpdateDraft ?? false;
  const canCreateTechnicalSketch =
    response?.draft?.perms.canCreateTechnicalSketch ?? false;
  const canViewSketchDetail =
    response?.draft?.perms.canViewSketchDetail ?? false;
  const showIconButton = useIconButton();
  const belowLg = useBreakpoint("lg");
  const { openConfirmModalAsync } = useGlobalModal();
  const createAllNotificationMutation = useCreateAllNotificationMutation();

  const handleNotifyAll = async () => {
    const confirmed = await openConfirmModalAsync({
      title: translateKey(CK.notifyAll),
      message: translateKeyWithParams(PRO.messages.notifyAllConfirm, {
        name: sketchDetail?.name ?? "",
      }),
      confirmLabel: MESSAGES.system.confirm,
      cancelLabel: MESSAGES.system.cancel,
    });
    if (!confirmed || !sketchDetail) return;
    try {
      const dto = NOTIFICATION_MESSAGES.sketch.approvedAndReadyToWork(
        sketchDetail.name,
      );
      await createAllNotificationMutation.mutateAsync(dto);
      Toast.success(translateKey(PRO.toasts.notifyAllSuccess));
    } catch (e) {
      Toast.error(mapCreateNotificationError(e));
    }
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={backHref}
        backText={backText}
        message={translateKey(PRO.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={
              proposal
                ? `${translateKey(PRO.pages.detail)} - ${PROPOSAL_TYPE_LABEL[proposal.type]}`
                : translateKey(PRO.pages.detail)
            }
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {isSketchProposal && !belowLg && (
            <div className={styles.mainActions}>
              <NotifyAllButton
                disabled={false}
                loading={createAllNotificationMutation.isPending}
                onClick={() => void handleNotifyAll()}
              />
              <CopyDataButton
                to={`${ROUTES.rd.createSketch.path}?copyFrom=${proposal?.technicalSketchId ?? ""}`}
                disabled={false}
                state={{ from: "proposal", proposalId: proposal?.id }}
              />
              <EditDataButton
                to={ROUTES.rd.updateSketch.to(
                  proposal?.technicalSketchId ?? "",
                )}
                disabled={!canEditSketch}
                state={{ from: "proposal", proposalId: proposal?.id }}
              />
            </div>
          )}
          {isSketchProposal && belowLg && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <NotifyAllButton
                  disabled={false}
                  loading={createAllNotificationMutation.isPending}
                  onClick={() => void handleNotifyAll()}
                  iconOnly
                />
                <CopyDataButton
                  to={`${ROUTES.rd.createSketch.path}?copyFrom=${proposal?.technicalSketchId ?? ""}`}
                  iconOnly
                  disabled={false}
                  state={{ from: "proposal", proposalId: proposal?.id }}
                />
                <EditDataButton
                  to={ROUTES.rd.updateSketch.to(
                    proposal?.technicalSketchId ?? "",
                  )}
                  disabled={!canEditSketch}
                  iconOnly
                  state={{ from: "proposal", proposalId: proposal?.id }}
                />
              </div>
            </div>
          )}
          {isDraftProposal && !showIconButton && (
            <div className={styles.mainActions}>
              <CopyDataButton
                to={`${ROUTES.rd.createDraft.path}?copyFrom=${proposal?.draftId ?? ""}`}
                disabled={false}
                state={{ from: "proposal", proposalId: proposal?.id }}
              />
              <EditDataButton
                to={ROUTES.rd.updateDraft.to(proposal?.draftId ?? "")}
                disabled={!canEditDraft}
                state={{ from: "proposal", proposalId: proposal?.id }}
              />
            </div>
          )}
          {isDraftProposal && showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <CopyDataButton
                  to={`${ROUTES.rd.createDraft.path}?copyFrom=${proposal?.draftId ?? ""}`}
                  iconOnly
                  disabled={false}
                  state={{ from: "proposal", proposalId: proposal?.id }}
                />
                <EditDataButton
                  to={ROUTES.rd.updateDraft.to(proposal?.draftId ?? "")}
                  disabled={!canEditDraft}
                  iconOnly
                  state={{ from: "proposal", proposalId: proposal?.id }}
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
        isEmpty={!proposal}
        emptyMessage={translateKey(PRO.errors.notFound)}
      >
        {proposal ? (
          proposal.type === PROPOSAL_TYPE.draft ? (
            <DraftProposalDetailPage
              proposal={proposal}
              draft={draftDetail}
              canCreateTechnicalSketch={canCreateTechnicalSketch}
              canViewSketchDetail={canViewSketchDetail}
              canReview={canReview}
              needReview={needReview}
              currentStep={currentStep}
              onReviewSuccess={async () => {
                window.location.reload();
              }}
            />
          ) : (
            <SketchProposalDetailPage
              proposal={proposal}
              sketch={sketchDetail}
              canReview={canReview}
              needReview={needReview}
              currentStep={currentStep}
              onReviewSuccess={async () => {
                window.location.reload();
              }}
            />
          )
        ) : null}
      </DataState>
    </section>
  );
}
