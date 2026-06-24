import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
} from "@/components/typography/text";
import { useBreakpoint } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./ItemCardFallback.module.css";

const IK = LOCALE_KEYS.inventory.item.labels;

type ItemCardFallbackProps = {
  quantity: number;
  weightedAverage: number;
  warehouseName: string;
  category: string;
};

export function ItemCardFallback({
  quantity,
  weightedAverage,
  warehouseName,
  category,
}: ItemCardFallbackProps) {
  const isXs = useBreakpoint("xs");
  const textSize = isXs ? TEXT_SIZES.xs : TEXT_SIZES.sm;

  return (
    <div className={styles.wrapper}>
      <span className={styles.row}>
        <Text
          textSize={textSize}
          tone={TEXT_TONES.secondary}
          weight={TEXT_WEIGHTS.bold}
          truncate
        >
          {translateKey(IK.quantity)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.muted} truncate>
          {quantity}
        </Text>
      </span>
      <span className={styles.row}>
        <Text
          textSize={textSize}
          tone={TEXT_TONES.secondary}
          weight={TEXT_WEIGHTS.bold}
          truncate
        >
          {translateKey(IK.weightedAverage)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.muted} truncate>
          {weightedAverage}
        </Text>
      </span>
      <span className={styles.row}>
        <Text
          textSize={textSize}
          tone={TEXT_TONES.secondary}
          weight={TEXT_WEIGHTS.bold}
          truncate
        >
          {translateKey(IK.warehouseName)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.muted} truncate>
          {warehouseName}
        </Text>
      </span>
      <span className={styles.row}>
        <Text
          textSize={textSize}
          tone={TEXT_TONES.secondary}
          weight={TEXT_WEIGHTS.bold}
          truncate
        >
          {translateKey(IK.itemCategory)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.muted} truncate>
          {category}
        </Text>
      </span>
    </div>
  );
}
