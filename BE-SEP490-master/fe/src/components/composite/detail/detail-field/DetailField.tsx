import styles from "./DetailField.module.css";
import { Text, TEXT_SIZES, TEXT_WEIGHTS, TEXT_TONES } from "../../../typography/text";
import clsx from "clsx";
import { DetailFieldValue } from "./detail-field-value";

type DetailFieldProps = {
  label: string;
  value: React.ReactNode;
  span?: 1 | 2;
  useValueContainer?: boolean;
};

export function DetailField({
  label,
  value,
  span = 1,
  useValueContainer = true,
}: DetailFieldProps) {
  return (
    <div className={clsx(styles.field, span === 2 && styles.span2)}>
      <Text
        textSize={TEXT_SIZES.base}
        weight={TEXT_WEIGHTS.medium}
        tone={TEXT_TONES.secondary}
      >
        {label}
      </Text>

      {useValueContainer ? (
        <DetailFieldValue>{value}</DetailFieldValue>
      ) : (
        <div className={styles.rawValue}>{value}</div>
      )}
    </div>
  );
}
