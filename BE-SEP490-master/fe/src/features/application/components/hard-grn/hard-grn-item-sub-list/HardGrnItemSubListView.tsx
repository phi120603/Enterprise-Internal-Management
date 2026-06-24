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
import { HardGrnItemTable } from "./hard-grn-item-table";
import { HardGrnItemCard } from "./hard-grn-item-card";
import styles from "./HardGrnItemSubList.module.css";

type HardGrnItemSubListProps = {
  items: Array<SoftItem | SoftItemUi>;
  itemCategory: ItemCategoryUi;
};

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const CK = LOCALE_KEYS.common;

export function HardGrnItemSubList({
  items,
  itemCategory,
}: HardGrnItemSubListProps) {
  const showCardView = useDetailSubListCardView();

  return (
    <div className={styles.container}>
      <Heading
        level={4}
        className={styles.sectionTitle}
        weight={TEXT_WEIGHTS.semibold}
      >
        {translateKey(HARD_GRN.labels.items)}
      </Heading>

      {showCardView ? (
        items.length === 0 ? (
          <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
            {translateKey(HARD_GRN.errors.emptyItems)}
          </Text>
        ) : (
          <TableCardList
            data={items}
            renderCard={(item) => (
              <HardGrnItemCard
                key={item.itemId ?? item.code}
                item={item}
                itemCategory={itemCategory}
              />
            )}
            emptyMessage={translateKey(HARD_GRN.errors.emptyItems)}
            loading={false}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <HardGrnItemTable items={items} itemCategory={itemCategory} />
      )}
    </div>
  );
}
