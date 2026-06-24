import { type SoftItem, type SoftItemUi } from "@/entities/soft-item";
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
import { ReplacementOrderItemTable } from "./replacement-order-item-table";
import { ReplacementOrderItemCard } from "./replacement-order-item-card";
import styles from "./ReplacementOrderItemSubList.module.css";

type ReplacementOrderItemSubListProps = {
  items: Array<SoftItem | SoftItemUi>;
  itemCategory: ItemCategoryUi;
};

const QC = LOCALE_KEYS.application.replacementOrder;
const CK = LOCALE_KEYS.common;
const RO = LOCALE_KEYS.application.replacementOrder;

export function ReplacementOrderItemSubList({
  items,
  itemCategory,
}: ReplacementOrderItemSubListProps) {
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
            {translateKey(RO.errors.emptyItems)}
          </Text>
        ) : (
          <TableCardList
            data={items}
            renderCard={(item) => (
              <ReplacementOrderItemCard
                key={item.itemId ?? item.code}
                item={item}
                itemCategory={itemCategory}
              />
            )}
            emptyMessage={translateKey(RO.errors.emptyItems)}
            loading={false}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <ReplacementOrderItemTable items={items} itemCategory={itemCategory} />
      )}
    </div>
  );
}
