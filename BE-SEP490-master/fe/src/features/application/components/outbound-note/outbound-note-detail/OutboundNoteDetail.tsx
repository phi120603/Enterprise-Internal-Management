import { type OutboundNoteBaseDetailUi } from "@/features/application/entities/outbound-note";
import { type SketchDetailUi } from "@/entities/sketch";
import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Text, TEXT_SIZES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  getApplicationStatusTone,
  getBackendDrivenApprovalSectionVisibility,
} from "@/features/application/utils";
import { ApplicationApprovalSection } from "@/components/domain/application/application-approval-section";
import { ApplicationReviewSection } from "../../application-review-section";
import { type Approval } from "@/entities/approval";
import { Alert, ALERT_VARIANTS } from "@/components/composite/feedback/alert";
import { useScrollFocusOnVisible } from "@/hooks/ui";
import { SketchDetailAccordion } from "@/components/domain/sketch/sketch-detail-accordion";
import { OutboundNoteItemDetailSubList } from "./outbound-note-item-detail-sub-list";

const OBN = LOCALE_KEYS.application.outboundNote;
const APP = LOCALE_KEYS.application;
const CK = LOCALE_KEYS.common;

type OutboundNoteDetailProps = {
  outboundNote: OutboundNoteBaseDetailUi;
  sketchUi?: SketchDetailUi | null;
  canViewFabricDetail?: boolean;
  openSketchAccordionByDefault: boolean;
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
};

export function OutboundNoteDetail({
  outboundNote,
  sketchUi,
  canViewFabricDetail = false,
  openSketchAccordionByDefault,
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
}: OutboundNoteDetailProps) {
  const { showApprovalSection, showReviewSection, reviewStepNo } =
    getBackendDrivenApprovalSectionVisibility({
      approvals,
      needReview,
      canReview,
      currentStep,
    });
  const displayError = apiError ?? formError;
  const errorRef = useScrollFocusOnVisible<HTMLDivElement>(!!displayError);

  const statusTone = getApplicationStatusTone(outboundNote.application.status);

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
            label={translateKey(OBN.labels.title)}
            value={outboundNote.title}
            span={2}
          />
          <DetailField
            label={translateKey(OBN.labels.createdAt)}
            value={outboundNote.createdAt}
          />
          <DetailField
            label={translateKey(OBN.labels.createdBy)}
            value={outboundNote.createdBy.fullName}
          />
          <DetailField
            label={translateKey(APP.labels.status)}
            value={
              <Text textSize={TEXT_SIZES.sm} tone={statusTone}>
                {outboundNote.application.status}
              </Text>
            }
          />
          <DetailField
            label={translateKey(OBN.labels.itemCategory)}
            value={outboundNote.itemCategory}
          />
          <DetailField
            label={translateKey(OBN.labels.note)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={outboundNote.note}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />
        </DetailGrid>
      </Card>

      {(outboundNote.hardGrn || outboundNote.qc) && sketchUi && (
        <SketchDetailAccordion
          sketchUi={sketchUi}
          canViewFabricDetail={canViewFabricDetail}
          defaultOpen={openSketchAccordionByDefault}
          fabricDetailState={sketchFabricDetailState}
        />
      )}

      <Card>
        <OutboundNoteItemDetailSubList items={outboundNote.items} />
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
