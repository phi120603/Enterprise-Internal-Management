import { type RecordDetailUi } from "../../../entities/record";
import { type Approval } from "@/entities/approval";
import { getBackendDrivenApprovalSectionVisibility } from "@/features/application/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  SplitRow,
  SplitLeft,
  SplitRight,
} from "@/components/composite/split-row";
import { Card } from "@/components/ui/card/Card";
import { CARD_HEIGHT } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail/DetailGrid";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";
import { DetailField } from "@/components/composite/detail/detail-field";
import { ImageCard } from "@/components/composite/image-card";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { VendorDetailCard } from "@/components/domain/vendor";
import { Text } from "@/components/typography/text";
import { getApplicationStatusTone } from "@/features/application/utils";
import { type SketchDetailUi } from "@/entities/sketch";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import styles from "./RecordDetail.module.css";

type RecordDetailProps = {
  record: RecordDetailUi;
  sketchUi: SketchDetailUi | null;
  canViewFabricDetail?: boolean;
  sketchFabricDetailState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
    returnPath?: string;
    returnText?: string;
  };
  openSketchAccordionByDefault: boolean;
  approvals: Approval[];
  imageUrl?: string;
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

const CK = LOCALE_KEYS.common;
const RECORD = LOCALE_KEYS.application.record;
const APP = LOCALE_KEYS.application;

export function RecordDetail({
  record,
  sketchUi,
  canViewFabricDetail = false,
  sketchFabricDetailState,
  openSketchAccordionByDefault,
  approvals,
  imageUrl,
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
}: RecordDetailProps) {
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
          <Card>
            <DetailGrid>
              <DetailField
                label={translateKey(APP.labels.title)}
                value={record.title}
              />
              <DetailField
                label={translateKey(RECORD.labels.createdAt)}
                value={record.createdAt}
              />
              <DetailField
                label={translateKey(RECORD.labels.createdBy)}
                value={record.createdBy.name}
              />
              <DetailField
                label={translateKey(APP.labels.status)}
                value={
                  <Text
                    tone={getApplicationStatusTone(record.application.status)}
                  >
                    {record.application.status}
                  </Text>
                }
              />
              <DetailField
                label={translateKey(RECORD.labels.type)}
                value={record.type}
              />
              <DetailField
                label={translateKey(RECORD.labels.itemCategory)}
                value={record.itemCategory}
              />
              <DetailField
                label={translateKey(RECORD.labels.technicalSketch)}
                value={record.technicalSketch.name}
                span={2}
              />
              <DetailField
                label={translateKey(RECORD.labels.paymentAmount)}
                value={record.paymentAmount}
                span={2}
              />
            </DetailGrid>
          </Card>
        </SplitLeft>

        <SplitRight>
          <ImageCard
            title={translateKey(CK.image)}
            src={imageUrl}
            alt={record.title}
            height={CARD_HEIGHT.full}
          />
        </SplitRight>
      </SplitRow>

      {sketchUi && (
        <SketchDetailAccordion
          sketchUi={sketchUi}
          canViewFabricDetail={canViewFabricDetail}
          defaultOpen={openSketchAccordionByDefault}
          fabricDetailState={sketchFabricDetailState}
        />
      )}

      <div className={styles.vendorSection}>
        <VendorDetailCard
          vendor={record.vendor}
          title={translateKey(RECORD.labels.vendor)}
        />
      </div>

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
