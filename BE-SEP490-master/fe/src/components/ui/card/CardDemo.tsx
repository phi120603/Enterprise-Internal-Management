import { Card } from "./Card";
import { Text, TEXT_TONES } from "../../typography/text";

import styles from "./CardDemo.module.css";

export function CardDemo() {
  return (
    <div className={styles.wrapper}>
      <Card title="Basic Card">
        <Text tone={TEXT_TONES.secondary}>
          This is a simple card with standard content.
        </Text>
      </Card>

      <Card title="Card With Details">
        <Text>Main content area inside the card.</Text>

        <Text tone={TEXT_TONES.muted}>Additional supporting information.</Text>
      </Card>

      <Card title="Card With Actions">
        <Text tone={TEXT_TONES.secondary}>
          This card includes footer actions.
        </Text>

        <div className={styles.actions}>
          <button className={styles.button}>Cancel</button>
          <button className={`${styles.button} ${styles.primary}`}>
            Confirm
          </button>
        </div>
      </Card>

      <Card title="Hover Elevation" hoverable>
        <Text tone={TEXT_TONES.secondary}>Hover to see elevation change.</Text>
      </Card>
    </div>
  );
}
