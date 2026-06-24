import { ReviewCard } from "./review-card/ReviewCard";

type ApplicationReviewSectionProps = {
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

export function ApplicationReviewSection({
  stepNo,
  comment,
  commentError,
  onCommentChange,
  onCommentBlur,
  onApprove,
  onReject,
  approveLoading,
  rejectLoading,
}: ApplicationReviewSectionProps) {
  return (
    <>
      <ReviewCard
        stepNo={stepNo}
        comment={comment}
        commentError={commentError}
        onCommentChange={onCommentChange}
        onCommentBlur={onCommentBlur}
        onApprove={onApprove}
        onReject={onReject}
        approveLoading={approveLoading}
        rejectLoading={rejectLoading}
      />
    </>
  );
}
