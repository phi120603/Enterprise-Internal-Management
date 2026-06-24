import { Card } from "@/components/ui/card";
import { DetailGrid } from "@/components/composite/detail";
import { DetailField } from "@/components/composite/detail/detail-field/DetailField";
import { type PlanDetailUi } from "../../../entities/plan";
import styles from "./PlanDetail.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  RichTextDisplay,
  RICH_TEXT_DISPLAY_VARIANTS,
} from "@/components/composite/rich-text-display";
import { Text, TEXT_TONES } from "@/components/typography/text";
import {
  getPlanDueDateTone,
  getPlanStartDateTone,
  getPlanStatusTone,
} from "@/features/planning/utils";
import { MetricRow } from "@/features/planning/components/metric-row";

type PlanDetailProps = {
  planUi: PlanDetailUi;
  id?: string;
};

const PLAN = LOCALE_KEYS.planning.plan;
const CK = LOCALE_KEYS.common;

export function PlanDetail({ planUi, id }: PlanDetailProps) {
  const statusTone = getPlanStatusTone(planUi.status);
  const startDateTone = getPlanStartDateTone(planUi.startDate, planUi.status);
  const dueDateTone = getPlanDueDateTone(planUi.dueDate, planUi.status);
  const progressPercent = Number.parseFloat(planUi.progress.replace("%", ""));

  return (
    <div className={styles.container}>
      <Card id={id}>
        <DetailGrid>
          <DetailField
            label={translateKey(PLAN.labels.name)}
            value={planUi.name}
            span={2}
          />
          <DetailField
            label={translateKey(PLAN.labels.createdTime)}
            value={planUi.createdTime}
          />
          <DetailField
            label={translateKey(PLAN.labels.updatedTime)}
            value={planUi.updatedTime}
          />
          <DetailField
            label={translateKey(PLAN.labels.status)}
            value={<Text tone={statusTone}>{planUi.status}</Text>}
          />
          <DetailField
            label={translateKey(PLAN.labels.type)}
            value={planUi.type}
          />
          <DetailField
            label={translateKey(PLAN.labels.startDate)}
            value={<Text tone={startDateTone}>{planUi.startDate}</Text>}
          />
          <DetailField
            label={translateKey(PLAN.labels.dueDate)}
            value={<Text tone={dueDateTone}>{planUi.dueDate}</Text>}
          />
          <DetailField
            label={translateKey(PLAN.labels.target)}
            value={planUi.target}
          />
          <DetailField
            label={translateKey(PLAN.labels.username)}
            value={planUi.fullName}
          />
          <DetailField
            label={translateKey(PLAN.labels.description)}
            useValueContainer={false}
            value={
              <RichTextDisplay
                html={planUi.description}
                variant={RICH_TEXT_DISPLAY_VARIANTS.detailField}
                emptyFallback={translateKey(CK.noData)}
              />
            }
            span={2}
          />
        </DetailGrid>

        <div className={styles.metricsRow}>
          <MetricRow
            items={[
              {
                label: translateKey(PLAN.labels.pv),
                value: planUi.pv,
              },
              {
                label: translateKey(PLAN.labels.ev),
                value: planUi.ev,
                tone:
                  planUi.ev === planUi.pv
                    ? TEXT_TONES.success
                    : TEXT_TONES.warning,
              },
              {
                label: translateKey(PLAN.labels.pvAtDate),
                value: planUi.pvAtDate,
              },
              {
                label: translateKey(PLAN.labels.progress),
                value: planUi.progress,
                tone:
                  progressPercent >= 100
                    ? TEXT_TONES.success
                    : TEXT_TONES.warning,
                progressPercent: Number.isFinite(progressPercent)
                  ? progressPercent
                  : undefined,
              },
              {
                label: translateKey(PLAN.labels.spi),
                value: planUi.spi,
              },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
