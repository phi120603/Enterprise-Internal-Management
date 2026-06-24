import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
} from "@/components/typography/text";
import { useBreakpoint } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./RdCardFallback.module.css";

type RdCardFallbackProps = {
  version: number;
  status: string;
};

export function RdCardFallback({ version, status }: RdCardFallbackProps) {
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
          {translateKey(LOCALE_KEYS.common.version)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.secondary} truncate>
          v{version}
        </Text>
      </span>
      <span className={styles.row}>
        <Text
          textSize={textSize}
          tone={TEXT_TONES.secondary}
          weight={TEXT_WEIGHTS.bold}
          truncate
        >
          {translateKey(LOCALE_KEYS.common.status)}:
        </Text>
        <Text textSize={textSize} tone={TEXT_TONES.muted} truncate>
          {status}
        </Text>
      </span>
    </div>
  );
}
