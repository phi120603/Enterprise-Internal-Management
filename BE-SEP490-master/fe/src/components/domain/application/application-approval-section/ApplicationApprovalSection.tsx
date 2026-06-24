import { APPROVAL_STATUS, type Approval } from "@/entities/approval";
import { getCompletedApprovals } from "@/features/application/utils";
import { ApprovalCard } from "./approval-card";
import styles from "./ApplicationApprovalSection.module.css";

type ApplicationApprovalSectionProps = {
  approvals: Approval[];
};

export function ApplicationApprovalSection({
  approvals,
}: ApplicationApprovalSectionProps) {
  const completedApprovals = getCompletedApprovals(approvals)
    .filter((a) => a.approvalStatus !== APPROVAL_STATUS.skipped)
    .sort((a, b) => a.stepNo - b.stepNo);

  return (
    <div className={styles.section}>
      {completedApprovals.map((approval) => (
        <ApprovalCard
          key={`${approval.stepNo}-${approval.approvalStatus}-${approval.approvedAt ?? "na"}`}
          approval={approval}
        />
      ))}
    </div>
  );
}
