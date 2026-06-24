import { type HardGrnBaseDetailUi } from "../../../entities/hard-grn";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Text } from "@/components/typography/text";
import { getApplicationStatusTone } from "@/features/application/utils";
import { HardGrnItemSubList } from "../hard-grn-item-sub-list";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { type Approval } from "@/entities/approval";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const APP = LOCALE_KEYS.application;

type HardGrnDetailProps = {
  hardGrn: HardGrnBaseDetailUi;
  approvals: Approval[];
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

export function HardGrnDetail({
  hardGrn,
  approvals,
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
}: HardGrnDetailProps) {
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

      <Card>
        <DetailGrid>
          <DetailField
            label={translateKey(HARD_GRN.labels.title)}
            value={hardGrn.title}
            span={2}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.qc)}
            value={hardGrn.qc.title}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.softGrn)}
            value={hardGrn.qc.softGrn.title}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.record)}
            value={hardGrn.qc.softGrn.record.title}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.sketch)}
            value={hardGrn.qc.softGrn.record.sketch.name}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.vendor)}
            value={hardGrn.qc.softGrn.record.vendor.name}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.createdAt)}
            value={hardGrn.createdAt}
          />
          <DetailField
            label={translateKey(HARD_GRN.labels.createdBy)}
            value={hardGrn.createdBy.fullName}
          />
          <DetailField
            label={translateKey(APP.labels.status)}
            value={
              <Text tone={getApplicationStatusTone(hardGrn.application.status)}>
                {hardGrn.application.status}
              </Text>
            }
          />
        </DetailGrid>
      </Card>

      <Card>
        <HardGrnItemSubList
          items={hardGrn.items}
          itemCategory={hardGrn.qc.softGrn.record.itemCategory}
        />
      </Card>

      {showApprovalSection && (
        <ApplicationApprovalSection approvals={approvals} />
      )}

      {showReviewSection && (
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
      )}
    </>
  );
}
