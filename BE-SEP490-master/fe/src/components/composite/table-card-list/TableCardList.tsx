import { type ReactNode } from "react";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import styles from "./TableCardList.module.css";

type TableCardListProps<T> = {
  data: T[];
  loading?: boolean;
  renderCard: (item: T, index: number) => ReactNode;
  emptyMessage: string;
  loadingMessage: string;
};

export function TableCardList<T>({
  data,
  loading,
  renderCard,
  emptyMessage,
  loadingMessage,
}: TableCardListProps<T>) {
  if (data.length === 0) {
    return (
      <div className={styles.empty}>
        <Text
          textSize={TABLE_TYPOGRAPHY.cell.size}
          weight={TABLE_TYPOGRAPHY.cell.weight}
        >
          {loading ? loadingMessage : emptyMessage}
        </Text>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {data.map((item, index) => renderCard(item, index))}
    </div>
  );
}
