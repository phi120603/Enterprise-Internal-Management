import { type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { Heading } from "@/components/typography/heading";
import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
} from "@/components/typography/text";
import { TableCardList } from "@/components/composite/table-card-list";
import { useDetailSubListCardView } from "@/hooks/ui/breakpoint";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { QcItemTable } from "./qc-item-table";
import { QcItemCard } from "./qc-item-card";
import styles from "./QcItemSubList.module.css";

type QcItemSubListProps = {
  items: SoftItemUi[];
  itemCategory: ItemCategoryUi;
};

const QC = LOCALE_KEYS.application.qc;
const CK = LOCALE_KEYS.common;

export function QcItemSubList({ items, itemCategory }: QcItemSubListProps) {
  const showCardView = useDetailSubListCardView();

  return (
    <div className={styles.container}>
      <Heading
        level={4}
        className={styles.sectionTitle}
        weight={TEXT_WEIGHTS.semibold}
      >
        {translateKey(QC.labels.items)}
      </Heading>

      {showCardView ? (
        items.length === 0 ? (
          <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
            {translateKey(CK.noData)}
          </Text>
        ) : (
          <TableCardList
            data={items}
            renderCard={(item) => (
              <QcItemCard
                key={item.itemId ?? item.code}
                item={item}
                itemCategory={itemCategory}
              />
            )}
            emptyMessage={translateKey(CK.noData)}
            loading={false}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <QcItemTable items={items} itemCategory={itemCategory} />
      )}
    </div>
  );
}
