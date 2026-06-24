import { TEXT_TONES, type TextTone } from "@/components/typography/text";
import {
  APPROVAL_STATUS,
  type Approval,
  type ApprovalStatus,
} from "@/entities/approval/approval.model";
import { APPROVAL_STATUS_DOMAIN_TO_UI } from "@/entities/approval/approval.status.map";

const TERMINAL_APPROVAL_STATUSES = new Set<ApprovalStatus>([
  APPROVAL_STATUS.approved,
  APPROVAL_STATUS.rejected,
  APPROVAL_STATUS.skipped,
]);

function isApprovalTerminalStatus(status: ApprovalStatus): boolean {
  return TERMINAL_APPROVAL_STATUSES.has(status);
}

function getLastApproval(approvals: Approval[]): Approval | undefined {
  if (!approvals.length) return undefined;
  const sorted = [...approvals].sort((a, b) => a.stepNo - b.stepNo);
  return sorted.at(-1);
}

export function getApprovalStatusLabel(status: ApprovalStatus): string {
  return APPROVAL_STATUS_DOMAIN_TO_UI[status];
}

export function getCompletedApprovals(approvals: Approval[]): Approval[] {
  return approvals.filter((approval) =>
    isApprovalTerminalStatus(approval.approvalStatus),
  );
}

/**
 * Returns the currently active approval step — the step with the lowest stepNo
 * whose status is NOT terminal (approved / rejected / skipped).
 */
export function getActiveApproval(approvals: Approval[]): Approval | undefined {
  if (!approvals.length) return undefined;
  const sorted = [...approvals].sort((a, b) => a.stepNo - b.stepNo);
  return sorted.find((a) => !isApprovalTerminalStatus(a.approvalStatus));
}

export function getDisplayApprovalStepNo(
  approvals: Approval[],
): number | undefined {
  return (getActiveApproval(approvals) ?? getLastApproval(approvals))?.stepNo;
}

/**
 * Backend-driven detail-page behavior for review card rendering.
 * - needReview decides whether review card mode is active.
 * - canReview gates review card visibility by permission.
 * - currentStep is the step number shown on the review card.
 */
export function getBackendDrivenApprovalSectionVisibility(params: {
  approvals: Approval[];
  needReview?: boolean;
  canReview: boolean;
  currentStep?: number;
}): {
  showApprovalSection: boolean;
  showReviewSection: boolean;
  reviewStepNo: number | undefined;
} {
  return {
    showApprovalSection: getCompletedApprovals(params.approvals).length > 0,
    showReviewSection: params.needReview === true && params.canReview,
    reviewStepNo: params.currentStep,
  };
}

export function getApprovalStatusTone(
  status: ApprovalStatus,
): TextTone | undefined {
  switch (status) {
    case APPROVAL_STATUS.approved:
      return TEXT_TONES.success;
    case APPROVAL_STATUS.rejected:
      return TEXT_TONES.danger;
    case APPROVAL_STATUS.skipped:
      return TEXT_TONES.secondary;
    case APPROVAL_STATUS.pending:
      return undefined;
    case APPROVAL_STATUS.inProgress:
      return undefined;
    default:
      return undefined;
  }
}
