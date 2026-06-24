import {
  mapDraftDetailDomainToUi,
  type DraftDetailDomain,
} from "@/entities/draft";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { DraftInfoCard } from "@/components/domain/draft/draft-info-card";
import { DraftMetaCard } from "@/components/domain/draft/draft-meta-card";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { useMemo } from "react";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";
import { Card } from "@/components/ui/card";
import { SketchSubList } from "@/components/domain/sketch/sketch-sub-list";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";

const RD = LOCALE_KEYS.rd;

type DraftProposalDetailProps = {
  draft: DraftDetailDomain;
  proposalId?: string;
  canCreateTechnicalSketch?: boolean;
  canViewSketchDetail?: boolean;
  canReview: boolean;
  needReview?: boolean;
  currentStep?: number;
  comment: string;
  commentError?: string;
  apiError?: string;
  formError?: string | null;
  onCommentChange: (value: string) => void;
  onCommentBlur: () => void;
  onApprove: () => Promise<void>;
  onReject: () => Promise<void>;
  approveLoading?: boolean;
  rejectLoading?: boolean;
};

export function DraftProposalDetail({
  draft,
  proposalId,
  canCreateTechnicalSketch = false,
  canViewSketchDetail = false,
  canReview,
  needReview,
  currentStep,
  comment,
  commentError,
  apiError,
  formError,
  onCommentChange,
  onCommentBlur,
  onApprove,
  onReject,
  approveLoading,
  rejectLoading,
}: DraftProposalDetailProps) {
  const navigate = useNavigate();
  const draftUi = useMemo(() => mapDraftDetailDomainToUi(draft), [draft]);
  const { showApprovalSection, showReviewSection, reviewStepNo } =
    getBackendDrivenApprovalSectionVisibility({
      approvals: draft.approvals,
      needReview,
      canReview,
      currentStep,
    });
  const displayError = apiError ?? formError;
  const errorRef = useScrollFocusOnVisible<HTMLDivElement>(!!displayError);

  function handleViewSketchDetail(sketchId: string) {
    navigate(ROUTES.rd.sketchDetail.to(sketchId), {
      state: {
        from: "proposal",
        proposalId,
        draftId: draft.id,
      },
    });
  }

  return (
    <>
      {displayError && (
        <div ref={errorRef} tabIndex={-1}>
          <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
        </div>
      )}

      <SplitRow>
        <SplitLeft>
          <DraftInfoCard draftUi={draftUi} />
        </SplitLeft>

        <SplitRight>
          <DraftMetaCard draftUi={draftUi} imageUrl={draftUi.imageUrl} />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <Card title={translateKey(RD.draft.sections.sketches)}>
            <SketchSubList
              sketches={draftUi.sketches}
              draftId={draft.id}
              proposalId={proposalId}
              draftStatus={draftUi.status}
              disableViewDetail={!canViewSketchDetail}
              disableCreateSketch={!canCreateTechnicalSketch}
              onViewDetail={handleViewSketchDetail}
            />
          </Card>
        </SplitLeft>
      </SplitRow>

      {showApprovalSection && (
        <SplitRow>
          <SplitLeft>
            <ApplicationApprovalSection approvals={draft.approvals} />
          </SplitLeft>
        </SplitRow>
      )}

      {showReviewSection && (
        <SplitRow>
          <SplitLeft>
            <ApplicationReviewSection
              stepNo={reviewStepNo}
              comment={comment}
              commentError={commentError}
              onCommentChange={onCommentChange}
              onCommentBlur={onCommentBlur}
              onApprove={onApprove}
              onReject={onReject}
              approveLoading={approveLoading}
              rejectLoading={rejectLoading}
            />
          </SplitLeft>
        </SplitRow>
      )}
    </>
  );
}
