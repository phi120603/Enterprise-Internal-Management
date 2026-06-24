import {
  mapSketchDetailDomainToUi,
  type SketchDetailDomain,
} from "@/entities/sketch";
import { type Approval } from "@/entities/approval";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { SketchInfoCard } from "@/components/domain/sketch/sketch-info-card";
import { SketchMetaCard } from "@/components/domain/sketch/sketch-meta-card";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { useMemo } from "react";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";
import { Card } from "@/components/ui/card";
import { FabricCategorySketchViewSubList } from "@/components/domain/sketch/fabric-category-sketch-view-sub-list";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";

const RD = LOCALE_KEYS.rd;

type SketchProposalDetailProps = {
  approvals: Approval[];
  sketch: SketchDetailDomain;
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

export function SketchProposalDetail({
  approvals,
  sketch,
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
}: SketchProposalDetailProps) {
  const navigate = useNavigate();
  const sketchUi = useMemo(() => mapSketchDetailDomainToUi(sketch), [sketch]);

  function handleViewFabricDetail(id: string) {
    navigate(ROUTES.fabricCategory.fabricDetail.to(id), {
      state: {
        from: "proposal",
        proposalId: sketch.proposalId,
        sketchId: sketch.id,
      },
    });
  }
  const { showApprovalSection, showReviewSection, reviewStepNo } =
    getBackendDrivenApprovalSectionVisibility({
      approvals,
      needReview,
      canReview,
      currentStep,
    });
  const displayError = apiError ?? formError;
  const errorRef = useScrollFocusOnVisible<HTMLDivElement>(!!displayError);

  return (
    <>
      {displayError && (
        <div ref={errorRef} tabIndex={-1}>
          <Alert variant={ALERT_VARIANTS.error}>{displayError}</Alert>
        </div>
      )}

      <SplitRow>
        <SplitLeft>
          <SketchInfoCard sketchUi={sketchUi} />
        </SplitLeft>

        <SplitRight>
          <SketchMetaCard sketchUi={sketchUi} imageUrl={sketchUi.imageUrl} />
        </SplitRight>
      </SplitRow>

      <SplitRow>
        <SplitLeft>
          <Card title={translateKey(RD.sketch.labels.fabricCategories)}>
            <FabricCategorySketchViewSubList
              fabrics={sketchUi.fabrics}
              onViewDetail={handleViewFabricDetail}
              detailNavigationState={{
                from: "proposal",
                proposalId: sketch.proposalId,
                sketchId: sketch.id,
              }}
            />
          </Card>
        </SplitLeft>
      </SplitRow>

      {showApprovalSection && (
        <SplitRow>
          <SplitLeft>
            <ApplicationApprovalSection approvals={approvals} />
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
