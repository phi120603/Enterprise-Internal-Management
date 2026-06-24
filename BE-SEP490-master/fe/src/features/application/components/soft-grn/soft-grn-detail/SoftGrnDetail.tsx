import { type SoftGrnDetailUi } from "@/features/application/entities/soft-grn";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Text } from "@/components/typography/text";
import { getApplicationStatusTone } from "@/features/application/utils";
import { SoftGrnItemSubList } from "./soft-grn-item-sub-list";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { type Approval } from "@/entities/approval";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";
import { Button } from "@/components/composite/button";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import { type SketchDetailUi } from "@/entities/sketch";
import styles from "./SoftGrnDetail.module.css";

const GRN = LOCALE_KEYS.application.softGrn;
const APP = LOCALE_KEYS.application;
const CK = LOCALE_KEYS.common;

type SoftGrnDetailProps = {
  softGrn: SoftGrnDetailUi;
  sketchUi: SketchDetailUi | null;
  canViewFabricDetail?: boolean;
  openSketchAccordionByDefault?: boolean;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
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
  sourceDetailState?: {
    from?: string;
    returnPath?: string;
    returnText?: string;
  };
};

export function SoftGrnDetail({
  softGrn,
  sketchUi,
  canViewFabricDetail = false,
  openSketchAccordionByDefault = true,
  sketchFabricDetailState,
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
  sourceDetailState,
}: SoftGrnDetailProps) {
  const navigate = useNavigate();
  const replacementOrder = softGrn.replacementOrder;
  const isReplacementOrderSource = Boolean(replacementOrder);
  const sourceLabel = isReplacementOrderSource
    ? translateKey(GRN.labels.replacementOrder)
    : translateKey(GRN.labels.record);
  const sourceValue = replacementOrder?.title ?? softGrn.record.title;
  const sourceDetailTargetId = replacementOrder?.id ?? softGrn.record.id;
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
            label={translateKey(GRN.labels.title)}
            value={softGrn.title}
            span={2}
          />
          <DetailField label={sourceLabel} value={sourceValue} />
          <div className={styles.recordActionSection}>
            <Button
              type="button"
              onClick={() => {
                navigate(
                  isReplacementOrderSource
                    ? ROUTES.application.replacementOrderDetail.to(
                        sourceDetailTargetId,
                      )
                    : ROUTES.application.recordDetail.to(sourceDetailTargetId),
                  {
                    state: sourceDetailState,
                  },
                );
              }}
            >
              {translateKey(CK.viewDetails)}
            </Button>
          </div>
          <DetailField
            label={translateKey(GRN.labels.itemCategory)}
            value={softGrn.record.itemCategory}
          />
          <DetailField
            label={translateKey(GRN.labels.sketch)}
            value={softGrn.record.sketch.name}
          />
          <DetailField
            label={translateKey(GRN.labels.vendor)}
            value={softGrn.record.vendor.name}
          />
          <DetailField
            label={translateKey(GRN.labels.createdAt)}
            value={softGrn.createdAt}
          />
          <DetailField
            label={translateKey(GRN.labels.createdBy)}
            value={softGrn.createdBy.fullName}
          />
          <DetailField
            label={translateKey(APP.labels.status)}
            value={
              <Text tone={getApplicationStatusTone(softGrn.application.status)}>
                {softGrn.application.status}
              </Text>
            }
          />
        </DetailGrid>
      </Card>

      {sketchUi && (
        <SketchDetailAccordion
          sketchUi={sketchUi}
          canViewFabricDetail={canViewFabricDetail}
          defaultOpen={openSketchAccordionByDefault}
          fabricDetailState={sketchFabricDetailState}
        />
      )}

      {/* Items sub-table */}
      <Card>
        <SoftGrnItemSubList items={softGrn.items} />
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
