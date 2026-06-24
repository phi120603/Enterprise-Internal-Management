import { Heading } from "@/components/typography/heading";
import {
  Text,
  TEXT_SIZES,
  TEXT_TONES,
  TEXT_WEIGHTS,
} from "@/components/typography/text";
import { type SoftGrnItemUi } from "@/features/application/entities/soft-grn";
import { useDetailSubListCardView } from "@/hooks/ui/breakpoint";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { TableCardList } from "@/components/composite/table-card-list";
import { SoftGrnItemCard } from "./soft-grn-item-card";
import { SoftGrnItemTable } from "./soft-grn-item-table";
import styles from "./SoftGrnItemSubList.module.css";

type SoftGrnItemSubListProps = {
  items: SoftGrnItemUi[];
};

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;

export function SoftGrnItemSubList({ items }: SoftGrnItemSubListProps) {
  const showCardView = useDetailSubListCardView();

  return (
    <div className={styles.container}>
      <Heading
        level={4}
        className={styles.sectionTitle}
        weight={TEXT_WEIGHTS.semibold}
      >
        {translateKey(GRN.labels.items)}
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
              <SoftGrnItemCard key={item.itemId ?? item.code} item={item} />
            )}
            emptyMessage={translateKey(CK.noData)}
            loading={false}
            loadingMessage={translateKey(CK.loading)}
          />
        )
      ) : (
        <SoftGrnItemTable items={items} />
      )}
    </div>
  );
}
