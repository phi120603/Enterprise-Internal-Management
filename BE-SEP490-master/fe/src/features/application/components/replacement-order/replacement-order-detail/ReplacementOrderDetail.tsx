import { type ReplacementOrderBaseDetailUi } from "../../../entities/replacement-order";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Text } from "@/components/typography/text";
import { getApplicationStatusTone } from "@/features/application/utils";
import { ReplacementOrderItemSubList } from "../replacement-order-item-sub-list";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { type Approval } from "@/entities/approval";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";

const QC = LOCALE_KEYS.application.replacementOrder;
const APP = LOCALE_KEYS.application;

type ReplacementOrderDetailProps = {
  replacementOrder: ReplacementOrderBaseDetailUi;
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

export function ReplacementOrderDetail({
  replacementOrder,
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
}: ReplacementOrderDetailProps) {
  const failedItems = replacementOrder.items.filter(
    (item) => item.failedQuantity > 0,
  );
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
            label={translateKey(QC.labels.title)}
            value={replacementOrder.title}
            span={2}
          />
          <DetailField
            label={translateKey(QC.labels.qc)}
            value={replacementOrder.qc.title}
          />
          <DetailField
            label={translateKey(QC.labels.softGrn)}
            value={replacementOrder.qc.softGrn.title}
          />
          <DetailField
            label={translateKey(QC.labels.record)}
            value={replacementOrder.qc.softGrn.record.title}
          />
          <DetailField
            label={translateKey(QC.labels.sketch)}
            value={replacementOrder.qc.softGrn.record.sketch.name}
          />
          <DetailField
            label={translateKey(QC.labels.vendor)}
            value={replacementOrder.qc.softGrn.record.vendor.name}
          />
          <DetailField
            label={translateKey(QC.labels.createdAt)}
            value={replacementOrder.createdAt}
          />
          <DetailField
            label={translateKey(QC.labels.createdBy)}
            value={replacementOrder.createdBy.fullName}
          />
          <DetailField
            label={translateKey(APP.labels.status)}
            value={
              <Text
                tone={getApplicationStatusTone(
                  replacementOrder.application.status,
                )}
              >
                {replacementOrder.application.status}
              </Text>
            }
          />
        </DetailGrid>
      </Card>

      <Card>
        <ReplacementOrderItemSubList
          items={failedItems}
          itemCategory={replacementOrder.qc.softGrn.record.itemCategory}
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
