import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Text } from "@/components/typography/text";
import { Card } from "@/components/ui/card";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type Approval } from "@/entities/approval";
import {
  getApprovalStatusLabel,
  getApprovalStatusTone,
} from "@/features/application/utils";
import { formatDateISOToVN } from "@/utils";

type ApprovalCardProps = {
  approval: Approval;
};

const APP = LOCALE_KEYS.application;

export function ApprovalCard({ approval }: ApprovalCardProps) {
  const statusLabel = getApprovalStatusLabel(approval.approvalStatus);
  const statusTone = getApprovalStatusTone(approval.approvalStatus);

  return (
    <Card title={`${translateKey(APP.labels.approvalStep)} ${approval.stepNo}`}>
      <DetailGrid>
        <DetailField
          label={translateKey(APP.labels.approvedBy)}
          value={approval.approvedBy?.fullName ?? "-"}
        />
        <DetailField
          label={translateKey(APP.labels.status)}
          value={<Text tone={statusTone}>{statusLabel}</Text>}
        />
        <DetailField
          label={translateKey(APP.labels.approvedAt)}
          value={
            approval.approvedAt ? formatDateISOToVN(approval.approvedAt) : "-"
          }
        />
        {approval.comment && (
          <DetailField
            label={translateKey(APP.labels.comment)}
            span={2}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={approval.comment}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
              />
            }
          />
        )}
      </DetailGrid>
    </Card>
  );
}
