import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type OutboundNoteItemRow } from "../outbound-note-item-detail.types";

const OBN = LOCALE_KEYS.application.outboundNote;
const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

type OutboundNoteItemDetailCardProps = {
  data: OutboundNoteItemRow[];
};

export function OutboundNoteItemDetailCard({
  data,
}: OutboundNoteItemDetailCardProps) {
  if (data.length === 0) {
    return (
      <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
        {translateKey(OBN.errors.invalidItems)}
      </Text>
    );
  }

  return (
    <TableCardList
      data={data}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.name ?? item.code ?? "-"}
          fields={[
            {
              label: translateKey(INV.item.labels.code),
              value: item.code ?? "-",
            },
            {
              label: translateKey(INV.item.labels.skuCode),
              value: item.skuCode ?? "-",
            },
            {
              label: translateKey(INV.item.labels.warehouseName),
              value: item.warehouseName ?? "-",
            },
            {
              label: translateKey(OBN.labels.currentQuantity),
              value: String(item.oldQuantity),
            },
            {
              label: translateKey(OBN.labels.exportedQuantity),
              value: String(item.exportedQuantity),
            },
            {
              label: translateKey(OBN.labels.remainingQuantity),
              value: String(item.remainingQuantity),
            },
          ]}
        />
      )}
      emptyMessage={translateKey(OBN.errors.invalidItems)}
      loading={false}
      loadingMessage={translateKey(CK.loading)}
    />
  );
}
