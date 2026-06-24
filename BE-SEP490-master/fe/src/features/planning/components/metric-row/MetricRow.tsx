import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
  type TextTone,
} from "@/components/typography/text";
import { ProgressBar, PROGRESS_BAR_COLORS } from "@/components/ui/progress-bar";
import { clampPercent } from "@/utils";
import styles from "./MetricRow.module.css";

export type MetricItem = {
  label: string;
  value: string;
  tone?: TextTone;
  progressPercent?: number;
};

type MetricRowProps = {
  items: MetricItem[];
};

export function MetricRow({ items }: MetricRowProps) {
  return (
    <div className={styles.grid}>
      {items.map((item) => {
        const progressPercent =
          typeof item.progressPercent === "number"
            ? clampPercent(item.progressPercent)
            : undefined;

        return (
          <div key={item.label} className={styles.metricCard}>
            <Text
              textSize={TEXT_SIZES.xs}
              weight={TEXT_WEIGHTS.semibold}
              tone={TEXT_TONES.secondary}
              className={styles.metricLabel}
            >
              {item.label}
            </Text>

            <Text
              textSize={TEXT_SIZES.xl}
              weight={TEXT_WEIGHTS.bold}
              tone={item.tone}
              className={styles.metricValue}
            >
              {item.value}
            </Text>

            {typeof progressPercent === "number" && (
              <ProgressBar
                value={progressPercent}
                color={
                  progressPercent >= 100
                    ? PROGRESS_BAR_COLORS.success
                    : PROGRESS_BAR_COLORS.warning
                }
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
