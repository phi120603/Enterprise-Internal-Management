import styles from "./DetailTableField.module.css";
import {
  Text,
  TEXT_SIZES,
  TEXT_WEIGHTS,
  TEXT_TONES,
} from "../../../typography/text";

type DetailTableFieldProps = {
  label?: string;
  children: React.ReactNode;
};

export function DetailTableField({ label, children }: DetailTableFieldProps) {
  return (
    <div className={styles.field}>
      {label && (
        <Text
          textSize={TEXT_SIZES.base}
          weight={TEXT_WEIGHTS.medium}
          tone={TEXT_TONES.secondary}
        >
          {label}
        </Text>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
