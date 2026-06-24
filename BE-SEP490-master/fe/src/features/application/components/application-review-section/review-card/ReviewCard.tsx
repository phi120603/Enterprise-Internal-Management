import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { Card, CARD_HEIGHT } from "@/components/ui/card";
import { translateKey } from "@/lib";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { LOCALE_KEYS } from "@/locales";
import styles from "./ReviewCard.module.css";

type ReviewCardProps = {
  stepNo?: number;
  comment: string;
  commentError?: string;
  onCommentChange: (value: string) => void;
  onCommentBlur: () => void;
  onApprove: () => Promise<void>;
  onReject: () => Promise<void>;
  approveLoading?: boolean;
  rejectLoading?: boolean;
};

const APP = LOCALE_KEYS.application;

export function ReviewCard({
  stepNo,
  comment,
  commentError,
  onCommentChange,
  onCommentBlur,
  onApprove,
  onReject,
  approveLoading = false,
  rejectLoading = false,
}: ReviewCardProps) {
  const isPending = approveLoading || rejectLoading;

  return (
    <Card
      height={CARD_HEIGHT.full}
      className={styles.reviewCard}
      title={
        stepNo !== undefined
          ? `${translateKey(APP.labels.approvalStep)} ${stepNo}`
          : undefined
      }
    >
      <RichTextareaFormField
        id="comment"
        label={translateKey(APP.labels.comment)}
        value={comment}
        onChange={onCommentChange}
        onBlur={onCommentBlur}
        error={commentError}
        placeholder={translateKey(APP.labels.commentPlaceholder)}
        maxLength={1000}
        toolbarWrap={true}
        span={2}
        fullWidth
        required
      />
      <div className={styles.actions}>
        <Button
          variant={BUTTON_VARIANTS.danger}
          loading={rejectLoading}
          disabled={isPending}
          onClick={onReject}
        >
          {translateKey(APP.labels.rejectAction)}
        </Button>
        <Button
          variant={BUTTON_VARIANTS.success}
          loading={approveLoading}
          disabled={isPending}
          onClick={onApprove}
        >
          {translateKey(APP.labels.approveAction)}
        </Button>
      </div>
    </Card>
  );
}
