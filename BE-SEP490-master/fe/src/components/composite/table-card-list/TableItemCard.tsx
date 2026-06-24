import { type ReactNode } from "react";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import styles from "./TableItemCard.module.css";

export type TableItemCardField = {
  label: string;
  value: ReactNode;
};

type TableItemCardProps = {
  title: ReactNode;
  fields?: TableItemCardField[];
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function TableItemCard({
  title,
  fields,
  action,
  className,
  children,
}: TableItemCardProps) {
  return (
    <div className={`${styles.card}${className ? ` ${className}` : ""}`}>
      <div className={styles.header}>
        <div className={styles.title}>
          <Text
            textSize={TABLE_TYPOGRAPHY.cellStrong.size}
            weight={TABLE_TYPOGRAPHY.cellStrong.weight}
          >
            {title}
          </Text>
        </div>
        {action && <div className={styles.action}>{action}</div>}
      </div>

      {fields && fields.length > 0 && (
        <div className={styles.fields}>
          {fields.map((field, i) => (
            <div key={i} className={styles.field}>
              <span className={styles.label}>{field.label}</span>
              <div className={styles.value}>{field.value}</div>
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
}
